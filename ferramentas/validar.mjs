// Validador do repo (roda no CI e na sua máquina: `npm run validar`).
// Confere: esquema de cada lugar, licença declarada, arquivo sem dono, tamanho de foto/textura/modelo,
// triângulos por modelo, e privacidade (placa, rosto declarado, dado pessoal, nome de criança, endereço de casa).
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep, basename, extname } from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
import { imageSize } from 'image-size';
import { medirModelo } from './medir-modelo.mjs';
import { verificarTexto } from './privacidade.mjs';

const RAIZ = new URL('..', import.meta.url).pathname;
export const LIMITES = { modeloBytes: 2 * 1024 * 1024, texturaPx: 1024, triangulos: 40000, fotoPx: 1600, fotoBytes: 400 * 1024 };
const erros = [], avisos = [];
const erro = (arq, msg) => erros.push(`${arq}: ${msg}`);
const rel = (p) => relative(RAIZ, p).split(sep).join('/');
const listar = (dir) => existsSync(dir) ? readdirSync(dir, { recursive: true }).map((f) => join(dir, String(f))).filter((f) => statSync(f).isFile()) : [];

const esquema = JSON.parse(readFileSync(join(RAIZ, 'esquema/lugar.schema.json'), 'utf8'));
const ajv = new Ajv2020({ allErrors: true, strict: false });
const validarLugar = ajv.compile(esquema);

// ---------- 1. lugares ----------
const usados = new Set(), ids = new Map(), modelos = [];
for (const f of listar(join(RAIZ, 'lugares'))) {
  const r = rel(f);
  if (basename(f) === 'LEIA-ME.md' || basename(f) === '.gitkeep') continue;
  if (extname(f) !== '.json') { erro(r, 'só .json dentro de lugares/'); continue; }
  const partes = r.split('/');
  if (partes.length !== 3) { erro(r, 'o caminho tem de ser lugares/<cidade>/<id>.json'); continue; }
  const txt = readFileSync(f, 'utf8');
  let d; try { d = JSON.parse(txt); } catch (e) { erro(r, `JSON não abre: ${e.message}`); continue; }
  if (!validarLugar(d)) for (const e of validarLugar.errors) erro(r, `esquema: ${e.instancePath || '(raiz)'} ${e.message}${e.params?.allowedValues ? ' ' + JSON.stringify(e.params.allowedValues) : ''}`);
  if (d.id !== basename(f, '.json')) erro(r, `o id "${d.id}" tem de ser igual ao nome do arquivo`);
  if (d.cidade !== partes[1]) erro(r, `a cidade "${d.cidade}" tem de ser igual à pasta "${partes[1]}"`);
  if (ids.has(d.id)) erro(r, `id repetido (também em ${ids.get(d.id)})`); else ids.set(d.id, r);
  for (const p of verificarTexto(txt, d)) erro(r, `privacidade: ${p}`);
  for (const c of d.fotos?.creditos || []) {
    if (!existsSync(join(RAIZ, c.arquivo))) erro(r, `foto não existe: ${c.arquivo}`);
    usados.add(c.arquivo);
  }
  if (d.fotos?.frente && !(d.fotos.creditos || []).some((c) => c.arquivo === d.fotos.frente)) erro(r, 'fotos.frente precisa estar em fotos.creditos (com autor e licença)');
  if (d.modelo) { usados.add(d.modelo.arquivo); modelos.push([r, d.modelo]); if (!existsSync(join(RAIZ, d.modelo.arquivo))) erro(r, `modelo não existe: ${d.modelo.arquivo}`); }
}

// ---------- 2. fotos e texturas: tamanho e dono (licença declarada) ----------
for (const f of listar(join(RAIZ, 'fotos'))) {
  const r = rel(f); if (basename(f) === '.gitkeep') continue;
  if (!usados.has(r)) erro(r, 'foto sem lugar que declare autor e licença (fotos.creditos)');
  const t = statSync(f).size; if (t > LIMITES.fotoBytes) erro(r, `foto com ${(t / 1024).toFixed(0)} KB (máximo ${LIMITES.fotoBytes / 1024} KB)`);
  try { const { width, height } = imageSize(readFileSync(f)); if (Math.max(width, height) > LIMITES.fotoPx) erro(r, `foto com ${width}×${height} (máximo ${LIMITES.fotoPx} px no lado maior)`); }
  catch { erro(r, 'imagem que não abre'); }
}
for (const f of listar(join(RAIZ, 'texturas'))) {
  const r = rel(f); if (['.gitkeep', 'LEIA-ME.md'].includes(basename(f))) continue;
  if (!existsSync(f + '.licenca.json') && !f.endsWith('.licenca.json')) erro(r, 'textura sem o arquivo de licença ao lado (<nome>.licenca.json)');
  if (f.endsWith('.licenca.json')) { const l = JSON.parse(readFileSync(f, 'utf8')); if (!['CC0-1.0', 'CC-BY-4.0'].includes(l.licenca)) erro(r, 'textura só CC0-1.0 ou CC-BY-4.0'); continue; }
  try { const { width, height } = imageSize(readFileSync(f)); if (Math.max(width, height) > LIMITES.texturaPx) erro(r, `textura ${width}×${height} (máximo ${LIMITES.texturaPx}×${LIMITES.texturaPx})`); }
  catch { erro(r, 'imagem que não abre'); }
}

// ---------- 3. modelos: tamanho, triângulos e texturas dentro do .glb ----------
for (const f of listar(join(RAIZ, 'modelos'))) {
  const r = rel(f); if (['.gitkeep', 'LEIA-ME.md'].includes(basename(f))) continue;
  if (extname(f) !== '.glb') { erro(r, 'modelo só em .glb (glTF binário, texturas dentro)'); continue; }
  if (!usados.has(r)) erro(r, 'modelo sem lugar que declare autor e licença (campo "modelo")');
  const t = statSync(f).size; if (t > LIMITES.modeloBytes) erro(r, `modelo com ${(t / 1048576).toFixed(2)} MB (máximo 2 MB)`);
  try {
    const m = await medirModelo(f);
    if (m.triangulos > LIMITES.triangulos) erro(r, `${m.triangulos} triângulos (máximo ${LIMITES.triangulos})`);
    for (const x of m.texturas) if (Math.max(x.w, x.h) > LIMITES.texturaPx) erro(r, `textura "${x.nome}" ${x.w}×${x.h} (máximo ${LIMITES.texturaPx})`);
    console.log(`modelo ${r}: ${m.triangulos} triângulos, ${m.texturas.length} textura(s), ${(t / 1024).toFixed(0)} KB`);
  } catch (e) { erro(r, `não abre como glTF: ${e.message}`); }
}

// ---------- 4. nada pesado nem segredo solto no repo ----------
for (const f of listar(RAIZ).filter((f) => !/[\\/](node_modules|\.git)[\\/]/.test(f))) {
  const r = rel(f), n = basename(f).toLowerCase();
  if (/^\.env/.test(n) || /\.(pem|key|p12|pfx)$/.test(n)) erro(r, 'arquivo de chave ou .env não entra aqui');
  if (statSync(f).size > 5 * 1024 * 1024) erro(r, 'arquivo acima de 5 MB');
}

console.log(`\n${ids.size} lugares, ${usados.size} arquivos com licença declarada.`);
for (const a of avisos) console.log('aviso: ' + a);
if (erros.length) { console.error(`\n${erros.length} problema(s):\n` + erros.map((e) => '  - ' + e).join('\n')); process.exit(1); }
console.log('tudo certo.');
