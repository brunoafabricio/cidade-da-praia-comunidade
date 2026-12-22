# Como ajudar a construir a Cidade da Praia

Tem dois caminhos. Escolha o seu; os dois valem a recompensa (selo com o seu nome, item exclusivo e, para comércio, um mês de
anúncio grátis).

## Caminho 1: sem programar (5 minutos)

1. Crie uma conta grátis no GitHub: https://github.com/signup
2. Abra https://github.com/brunoafabricio/cidade-da-praia-comunidade/issues/new/choose
3. Escolha o que você quer mandar:
   - **Lugar novo**: uma praça, rua, igreja ou guarita que falta.
   - **Foto ou fachada**: arraste a foto para a caixa (sem rosto de pessoa e sem placa de carro).
   - **Modelo 3D**: oferecer ou pedir um modelo.
   - **Ideia de missão**: um minijogo num lugar real.
   - **Erro no mapa**: algo no lugar errado ou que mudou.
4. Preencha e clique em **Submit new issue**. A equipe responde por ali e transforma em arquivo para você.

Dica de foto: de manhã cedo a rua está vazia. Fotografe a fachada de frente, inteira, sem gente e sem carro na frente.

## Caminho 2: para dev

Precisa de Node 22 e Git.

```bash
git clone https://github.com/<seu-usuario>/cidade-da-praia-comunidade.git   # depois de clicar em Fork
cd cidade-da-praia-comunidade
npm ci
npm run validar      # confere tudo o que o CI confere
npm run teste        # testes do próprio validador
```

### Lugar novo

1. Copie um lugar parecido, por exemplo `lugares/capao-da-canoa/praca-do-farol.json`, para `lugares/<cidade>/<id>.json`.
   O `id` é o nome do arquivo: minúsculas, sem acento, com hífen (`praca-dos-camelos`).
2. Preencha. Os campos estão explicados em [`esquema/lugar.schema.json`](esquema/lugar.schema.json). O que mais importa:
   - `nome`: lugar público com o nome real; **comércio com nome genérico** ("Sorveteria da Sepé").
   - `lat` e `lng`: clique com o botão direito no OpenStreetMap ou no Google Maps e copie.
   - `tipo`: `marco` (uma peça que o jogo desenha: farol, igreja), `fachada` (um prédio que ganha fachada) ou `zona` (rua, praça grande).
   - `confianca`: `osm` (está no OpenStreetMap), `web` (duas fontes), `provavel` (uma fonte), `a-confirmar`.
   - `fonte`: de onde veio (link ou id do OpenStreetMap).
   - `autores`: **o seu nome ou apelido** (é o que vai no selo "Ajudou a construir").
   - `privacidade`: as quatro marcas em `true` (você confirma que não tem rosto, placa, dado pessoal nem casa de morador).
3. `npm run validar`, commit, push e abra o pull request. O modelo de PR traz a lista do que conferir.

### Foto

- Salve em `fotos/<cidade>/<id>-<n>.webp` (até 1600 px no lado maior e 400 KB; `cwebp -q 80 -resize 1600 0` resolve).
- Tire os metadados (localização) do arquivo: converter para WebP já tira.
- Ponha a foto em `fotos.creditos` do lugar, com `autor`, `licenca`, `pagina` (link de origem ou "obra própria"), `sem_rosto: true`
  e `sem_placa: true`. Foto sem lugar que declare a licença reprova no CI.

### Modelo 3D

- `.glb` (glTF binário, texturas dentro), em `modelos/<cidade>/<id>.glb`.
- Limites: **2 MB**, **40 mil triângulos**, texturas **1024×1024**. Confira com `npx gltf-transform inspect modelos/.../x.glb`.
- Estilo: low poly, cores chapadas, sem marca nem logo, origem no chão, 1 unidade = 1 metro, frente para +Z.
- Licença **CC0 ou CC BY**, obra sua. No lugar: `"modelo": {"arquivo": "modelos/...glb", "licenca": "CC0-1.0", "autor": "Seu nome", "obra_propria": true}`.
  Foto CC BY-SA não pode virar textura de modelo (a licença passaria para o modelo).

### Tradução

Os textos ficam em português nos arquivos. Para espanhol e inglês, veja a issue "Traduzir para espanhol": a ideia é um campo
`traducoes: {es: {nome, descricao}}` que ainda vai entrar no esquema. Comente lá antes de começar.

## O que o CI confere em todo pull request

| Trava | Regra |
|---|---|
| Esquema | Todo `lugares/**/*.json` segue `esquema/lugar.schema.json`; `id` = nome do arquivo; `cidade` = pasta; sem `id` repetido |
| Licença | Lugar em CC BY 4.0; modelo em CC0 ou CC BY; foto com licença livre e crédito; nenhum arquivo de foto ou modelo sem dono |
| Tamanho | Modelo ≤ 2 MB; textura ≤ 1024 px; foto ≤ 1600 px e 400 KB; nenhum arquivo acima de 5 MB |
| Triângulos | ≤ 40 mil por modelo (contados como o `gltf-transform inspect`) |
| Privacidade | Sem campo de dado pessoal (cpf, telefone, e-mail, morador...), sem padrão de placa, CPF, telefone ou e-mail, sem referência a criança, sem casa de morador; `privacidade` e `sem_rosto`/`sem_placa` declarados |
| Segredos | `gitleaks` no histórico do PR |

Quem revisa olha de novo as fotos (rosto e placa o robô não vê com certeza). Na hora de entrar no jogo há mais uma conferência.

## Combinados

- Seja gentil: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
- Ao mandar, você libera os dados e textos em CC BY 4.0 e o modelo na licença que escolheu.
- Dúvida? Abra uma issue. Não existe pergunta boba.
