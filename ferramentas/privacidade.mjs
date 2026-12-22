// Regras de privacidade do repo público (LGPD e bom senso). Valem para todo texto de lugares/.
// O jogo, na hora de importar, roda uma segunda conferência com uma lista privada (que não fica aqui).

// chaves que nunca podem aparecer num lugar (em qualquer nível do JSON)
const CHAVES_PROIBIDAS = /^(cpf|rg|cnh|telefone|celular|whats(app)?|e-?mail|morador(es)?|moradora|proprietari[oa]|dono|dona|idade|nascimento|crianca|criança|filh[oa]s?|placa_?(do_?)?carro|renavam)$/i;

const PADROES = [
  [/\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/, 'parece CPF'],
  [/\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/, 'parece CNPJ (comércio entra com nome genérico, sem documento)'],
  [/(\(\d{2}\)\s?|\b\d{2}\s)9?\d{4}[-\s]\d{4}\b/, 'parece telefone'],
  [/\+55\s?\d{2}/, 'parece telefone'],
  [/[\w.+-]+@[\w-]+\.[\w.]+/, 'parece e-mail'],
  [/\b[A-Z]{3}-?\d[A-Z0-9]\d{2}\b/, 'parece placa de carro'],
  [/\b(crian[çc]as?|meu filho|minha filha|meus filhos|filh[oa] d[oa]|menin[oa] d[oa]|net[oa] d[oa]|sobrinh[oa] d[oa])\b/i, 'fala de criança: nome ou referência a criança não entra'],
  [/\b([Cc]asa|[Rr]esid[êe]ncia) d[oa]s? (?=[A-ZÁÉÍÓÚ])|\b(minha|nossa|sua) casa\b|\bcasa de fam[íi]lia\b/u, 'parece casa de morador (casa particular não entra)'],
  [/\b(resid[êe]ncia|mora(m|dor|dora)? (na|no|em)|onde mor[ao]|apto\.?\s?\d|apartamento\s?\d|bloco\s?[a-z0-9]\b|condom[íi]nio)\b/i, 'parece endereço de casa ou de morador'],
  [/\b(rosto|selfie)\b/i, 'fala de rosto: foto com rosto não entra'],
];

function chaves(o, saida = []) {
  if (Array.isArray(o)) o.forEach((x) => chaves(x, saida));
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) { saida.push(k); chaves(v, saida); }
  return saida;
}

// textos livres que podem dizer "sem_rosto" (são campos do esquema); o resto do texto é conferido inteiro
const SEM_CAMPOS = (txt) => txt.replace(/"(sem_rosto|sem_placa|sem_dado_pessoal|sem_casa_de_morador)"/g, '""');

export function verificarTexto(txt, dados) {
  const achados = [];
  for (const k of chaves(dados)) if (CHAVES_PROIBIDAS.test(k)) achados.push(`campo "${k}" não pode existir (dado pessoal)`);
  const limpo = SEM_CAMPOS(txt);
  for (const [re, msg] of PADROES) { const m = limpo.match(re); if (m) achados.push(`${msg}: "${m[0]}"`); }
  if (dados && dados.categoria === 'comercio' && /(®|™|\blogo\b)/i.test(dados.nome || '')) achados.push('comércio com marca no nome: use nome genérico ("Sorveteria da Sepé")');
  return achados;
}
