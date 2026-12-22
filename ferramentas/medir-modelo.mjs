// Mede um .glb: triângulos e tamanho das texturas (o mesmo que `gltf-transform inspect` mostra).
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
export async function medirModelo(caminho) {
  const doc = await io.read(caminho);
  let tri = 0;
  for (const malha of doc.getRoot().listMeshes()) for (const p of malha.listPrimitives()) {
    const n = p.getIndices()?.getCount() ?? p.getAttribute('POSITION')?.getCount() ?? 0;
    const modo = p.getMode();
    tri += modo === 4 ? n / 3 : (modo === 5 || modo === 6) ? Math.max(0, n - 2) : 0;
  }
  const texturas = doc.getRoot().listTextures().map((t) => { const s = t.getSize(); return { nome: t.getName() || t.getURI(), w: s?.[0] ?? 0, h: s?.[1] ?? 0 }; });
  return { triangulos: Math.round(tri), texturas };
}
