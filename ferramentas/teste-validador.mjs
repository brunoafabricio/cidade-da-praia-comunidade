// Testes do validador: `npm run teste`. Prova que as travas pegam o que devem pegar.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Document, NodeIO } from '@gltf-transform/core';
import { verificarTexto } from './privacidade.mjs';

const ok = (o) => verificarTexto(JSON.stringify(o), o);

test('lugar público limpo passa', () => {
  assert.deepEqual(ok({ nome: 'Praça do Farol', endereco: 'Praça do Farol, Centro', descricao: 'Farol listrado e feirinha à noite.' }), []);
});
test('placa de carro é barrada', () => { assert.ok(ok({ descricao: 'carro IXC-4F21 parado na frente' }).some((m) => m.includes('placa'))); });
test('placa Mercosul sem traço é barrada', () => { assert.ok(ok({ descricao: 'ABC1D23 na foto' }).some((m) => m.includes('placa'))); });
test('telefone e e-mail são barrados', () => {
  assert.ok(ok({ descricao: 'ligue (11) 3456-7890' }).some((m) => m.includes('telefone')));
  assert.ok(ok({ descricao: 'fale com fulano@exemplo.com' }).some((m) => m.includes('e-mail')));
});
test('CPF é barrado', () => { assert.ok(ok({ descricao: '123.456.789-09' }).some((m) => m.includes('CPF'))); });
test('criança é barrada', () => { assert.ok(ok({ descricao: 'a pracinha onde meu filho brinca' }).length > 0); });
test('casa de morador é barrada', () => {
  assert.ok(ok({ nome: 'Casa do Joaquim', endereco: 'Rua X, 10' }).length > 0);
  assert.ok(ok({ endereco: 'Condomínio Y, apto 302' }).length > 0);
});
test('campo de dado pessoal é barrado', () => { assert.ok(ok({ extra: { telefone: '0' } }).some((m) => m.includes('telefone'))); });
test('comércio com marca no nome é barrado', () => {
  const o = { nome: 'Sorvete X®', categoria: 'comercio' }; assert.ok(verificarTexto(JSON.stringify(o), o).length > 0);
});
test('placa de aviso (não de carro) passa', () => { assert.deepEqual(ok({ extra: { placa: ['INTERDITADA', 'DESDE 10/2023 · NÃO ENTRE'] } }), []); });

test('conta triângulos de um .glb', async () => {
  const { medirModelo } = await import('./medir-modelo.mjs');
  const doc = new Document(); const buf = doc.createBuffer();
  const n = 12; const pos = new Float32Array(n * 9).map((_, i) => i % 7);
  const prim = doc.createPrimitive().setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(pos).setBuffer(buf));
  doc.createScene().addChild(doc.createNode().setMesh(doc.createMesh().addPrimitive(prim)));
  const f = join(mkdtempSync(join(tmpdir(), 'cdp-')), 't.glb'); writeFileSync(f, await new NodeIO().writeBinary(doc));
  assert.equal((await medirModelo(f)).triangulos, n);
});
