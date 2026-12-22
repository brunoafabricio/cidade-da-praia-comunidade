# Modelos 3D

`modelos/<cidade>/<id>.glb`, ligado a um lugar pelo campo `modelo` (arquivo, licença, autor, `obra_propria: true`).

| Limite | Valor |
|---|---|
| Formato | `.glb` (glTF binário, texturas dentro) |
| Tamanho | até 2 MB |
| Triângulos | até 40 mil (o jogo roda no celular) |
| Texturas | até 1024 × 1024 |
| Licença | CC0 1.0 ou CC BY 4.0, obra sua |

Estilo: low poly, cores chapadas, sem marca nem logo; origem no chão; 1 unidade = 1 metro; frente para +Z.
Medir antes de mandar: `npx gltf-transform inspect modelos/<cidade>/<id>.glb`. Encolher: `npx gltf-transform optimize entrada.glb saida.glb --texture-size 1024`.
