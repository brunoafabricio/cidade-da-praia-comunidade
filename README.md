<p align="center">
  <a href="https://cidadedapraia.tech"><img src="docs/imagens/cidade-da-praia.webp" alt="Cidade da Praia: o litoral norte gaúcho em 3D, grátis, no celular ou no computador" width="100%"></a>
</p>

<h1 align="center">Cidade da Praia · comunidade</h1>

<p align="center">
  <b>Ajude a construir o litoral norte gaúcho dentro do jogo.</b><br>
  Praças, ruas, igrejas, guaritas, fachadas e modelos 3D: o mapa da <a href="https://cidadedapraia.tech">Cidade da Praia</a> é aberto para todo mundo.
</p>

<p align="center">
  <a href="https://cidadedapraia.tech">Jogar agora</a> ·
  <a href="CONTRIBUTING.md">Como ajudar</a> ·
  <a href="https://github.com/brunoafabricio/cidade-da-praia-comunidade/issues?q=is%3Aopen+label%3A%22boa+primeira+tarefa%22">Boas primeiras tarefas</a> ·
  <a href="#in-english">English</a>
</p>

---

## O que é

A **Cidade da Praia** é um jogo 3D grátis, sem cadastro, que roda no navegador do celular: Xangri-Lá, Atlântida e o centro de Capão
da Canoa com as ruas de verdade, a praia, as lojas e os eventos do verão.

Este repositório guarda **só o mapa e os lugares**: um arquivo por lugar, com nome, ponto no mapa, fonte, fotos com licença livre e,
quando houver, o modelo 3D. O motor do jogo é fechado; o mapa é de todo mundo. Tudo o que entra aqui vai para o jogo na próxima
atualização.

<table>
  <tr>
    <td><img src="docs/imagens/jogo-de-cima.webp" alt="Vista de cima de um bairro de Xangri-Lá no jogo, com casas coloridas, ruas e uma praça"></td>
    <td><img src="docs/imagens/jogo-avenida.webp" alt="Avenida de Atlântida no jogo, com prédios e placas de rua"></td>
  </tr>
</table>

## O que dá para fazer

| Você é… | Pode ajudar com | Comece por |
|---|---|---|
| Quem mora ou veraneia no litoral | Lugar que falta, nome errado, algo que mudou, foto de praça ou fachada | [Abrir uma issue](https://github.com/brunoafabricio/cidade-da-praia-comunidade/issues/new/choose) (sem programar nada) |
| Dono de comércio | A foto da sua fachada | Issue **Foto ou fachada** (ganha anúncio grátis, veja abaixo) |
| Quem faz 3D (Blender) | Guarita, banca do camelódromo, fachadas genéricas, quiosques | Issue **Modelo 3D** e a pasta [`modelos/`](modelos/LEIA-ME.md) |
| Dev | Lugares em JSON, ferramentas de validação, tradução | [CONTRIBUTING.md](CONTRIBUTING.md) |
| Quem fala espanhol | Traduzir os textos (muitos turistas argentinos e uruguaios) | Issue "Traduzir para espanhol" |

## Recompensas

Quem ajuda aparece no jogo. Decidido pela equipe da Cidade da Praia:

1. **Selo "Ajudou a construir" com o seu nome no lugar.** O nome ou apelido que você puser em `autores` aparece na placa do lugar
   quando ele entrar no jogo.
2. **Item exclusivo no inventário.** Quem tiver uma contribuição aceita ganha um item que só a comunidade tem (o código vem pelo GitHub).
3. **Comércio que manda a foto da fachada ganha um mês de anúncio grátis no jogo.** A fachada entra com o nome genérico do jogo
   ("Sorveteria da Sepé"); com a sua autorização, o nome de verdade e o anúncio entram juntos.

## Regras de ouro (o CI confere)

- **Lugar público** (praça, rua, igreja, plataforma, guarita, rodoviária) entra com o **nome real**.
- **Comércio** entra com **nome genérico** ("Shopping da Sepé"), sem marca nem logo, até o dono autorizar.
- **Nunca:** casa de morador, nome de criança, rosto, placa de carro, telefone, e-mail ou qualquer dado pessoal.
- Foto só sua ou com licença livre (CC0, CC BY, CC BY-SA), **com crédito**.
- Modelo 3D: `.glb` até **2 MB**, até **40 mil triângulos**, texturas até **1024×1024**, **CC0 ou CC BY**, obra sua.

## Como está organizado

```
lugares/<cidade>/<id>.json   um arquivo por lugar (esquema em esquema/lugar.schema.json)
fotos/<cidade>/<id>-1.webp   fotos com licença livre (crédito em LICENCAS.md)
modelos/<cidade>/<id>.glb    modelos 3D (CC0 ou CC BY)
texturas/                    texturas soltas (até 1024 px) com <nome>.licenca.json ao lado
ferramentas/                 o validador que o CI roda (npm run validar)
```

Exemplo de lugar (`lugares/capao-da-canoa/praca-do-farol.json`, resumido):

```json
{
  "id": "praca-do-farol",
  "nome": "Praça do Farol, o Antigo Farol e a feirinha",
  "tipo": "marco",
  "endereco": "Praça do Farol, Centro",
  "lat": -29.76253,
  "lng": -50.01516,
  "confianca": "osm",
  "fonte": "OSM: Praça do Farol (way 490226165) e Antigo Farol (node 5131130968)",
  "cidade": "capao-da-canoa",
  "categoria": "publico",
  "licenca": "CC-BY-4.0",
  "autores": [{ "nome": "Seu nome ou apelido", "github": "seu-usuario" }]
}
```

Hoje são **40 lugares** em Capão da Canoa, Xangri-Lá (Atlântida, Guará), Osório e Tramandaí.

## Licenças

Dados e textos: **CC BY 4.0**. Código das ferramentas: **MIT**. Modelos 3D: **CC0 ou CC BY** de quem fez. Fotos: a licença do autor.
Ruas e coordenadas: © colaboradores do OpenStreetMap (ODbL). Detalhes em [LICENCAS.md](LICENCAS.md).
Convivência: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

---

## In English

**Cidade da Praia** ("Beach Town") is a free 3D browser game set on the northern coast of Rio Grande do Sul, Brazil (Xangri-Lá,
Atlântida, Capão da Canoa). This repository holds **only the map and the places**, open for anyone to improve; the game engine stays
closed.

- **What you can do:** add a public place (square, street, church, lifeguard tower), fix the map, send a photo of a shopfront,
  model 3D props (low poly, `.glb`, up to 2 MB and 40k triangles, textures up to 1024 px, CC0 or CC BY), or translate.
- **Rewards:** your name on the place with a "Helped build it" badge, an exclusive in-game inventory item, and shops that send their
  shopfront photo get one month of free in-game advertising.
- **Golden rules:** public places keep their real names; shops use generic names until the owner agrees; never private homes,
  children's names, faces, licence plates or personal data.
- **Licences:** data and text CC BY 4.0, tools MIT, 3D models CC0 or CC BY, photos keep their author's licence.

Start with the [good first issues](https://github.com/brunoafabricio/cidade-da-praia-comunidade/issues?q=is%3Aopen+label%3A%22boa+primeira+tarefa%22)
and [CONTRIBUTING.md](CONTRIBUTING.md) (Portuguese; issues in English or Spanish are welcome).
