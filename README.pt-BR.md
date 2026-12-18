# ARA 1797 — Construtor de Chaveamento

[English](README.md) · **Português** · [Español](README.es.md)

![ARA 1797 demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1797 logo">

> Chaves semeadas e fase de grupos numa parede de chaveamento.

O ARA 1797 monta chaves de torneio como as federações sorteiam: ordem padrão de cabeças de chave (o 1 só encontra o 2 na final), folgas para os melhores quando o número de participantes não é potência de dois, e fase de grupos opcional com semeadura serpente, jogos de turno único pelo método do círculo e classificação alimentando o mata-mata. Clique num nome na parede para avançá-lo. Local e privado: roda só em `127.0.0.1:17970`, só biblioteca padrão, zero dependências, sem telemetria.

## O que faz

- **Eliminatória simples semeada** — 2–128 participantes em ordem de cabeça de chave (ou sementes explícitas); a chave arredonda para potência de dois e os melhores recebem as folgas.
- **Parede clique-e-avance** — clique num vencedor e ele propaga por quartas, semifinais e final; clique de novo para desfazer daquela rodada em diante. Vencedores inválidos são rejeitados pela API.
- **Fase de grupos** — a semeadura serpente equilibra os grupos, o método do círculo gera todos os jogos do turno único e a classificação (3/1/0, saldo, gols pró, semente) escolhe os classificados.
- **Semeadura dos classificados** — os primeiros de grupo são semeados à frente dos segundos, premiando quem vence o grupo.
- **Mapa de resultados** — todo o estado é um objeto JSON (`results: {"R1M2": "Turquesa FC"}`), fácil de salvar, comparar e repetir.

## Demo (dados fictícios, data de referência 2026-12-18)

```text
$ ./bin/ara1797 demo
ARA 1797 — Tournament Bracket Builder (demo, reference 2026-12-18)
Copa Fictícia 2026 · 12 entrants · bracket 16 · 4 byes
— Round of 16
  R1M1  #1 Verde FC vs bye  → Verde FC
  R1M2  #8 Turquesa FC vs #9 Bordô EC  → Turquesa FC
  R1M3  #4 Âmbar AC vs bye  → Âmbar AC
  R1M4  #5 Violeta RC vs #12 Dourado RC  → Violeta RC
  R1M5  #2 Azul EC vs bye  → Azul EC
  R1M6  #7 Rosa Atlético vs #10 Oliva SC  → Oliva SC
  R1M7  #3 Coral SC vs bye  → Coral SC
  R1M8  #6 Cinza UD vs #11 Marinho AC  → Marinho AC
— Quarterfinals
  R2M1  #1 Verde FC vs #8 Turquesa FC  → Verde FC
  R2M2  #4 Âmbar AC vs #5 Violeta RC  → Âmbar AC
  R2M3  #2 Azul EC vs #10 Oliva SC  → Azul EC
  R2M4  #3 Coral SC vs #11 Marinho AC  → Coral SC
— Semifinals
  R3M1  #1 Verde FC vs #4 Âmbar AC  → Verde FC
  R3M2  #2 Azul EC vs #3 Coral SC  → Coral SC
— Final
  R4M1  #1 Verde FC vs #3 Coral SC  → Coral SC
matches played: 11/11 · champion: Coral SC
```

![Interface do ARA 1797](assets/print.png)

![Gráfico da árvore de chaveamento](assets/grafico.svg)

## Como rodar

Requer Node.js 22+ (type stripping nativo de TypeScript, zero dependências).

```sh
./bin/ara1797 demo                        # deterministic offline demo
./bin/ara1797 demo --lang pt              # CLI in Portuguese (en|pt|es)
./bin/ara1797 build exemplo/torneio.json  # groups + knockout example
./bin/ara1797 grafico > assets/grafico.svg
./bin/ara1797 serve                       # http://127.0.0.1:17970
./bin/ara1797 --version
make check                                # tests + chart diff + demo + example
```

A interface web é totalmente trilíngue — inglês por padrão, com seletor EN/PT/ES visível e preferência salva em `localStorage`.

## API

| Route | Description |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1797","porta":17970}` |
| `GET /api/demo` | Chave completa da demo (JSON) |
| `POST /api/bracket` | JSON do torneio (veja `exemplo/torneio.json`) → chave em JSON |

## Testes

`make check` roda a suíte de testes Node (ordem de sementes, folgas, propagação de zebras, grupos serpente, jogos de turno único, desempates da classificação, grupos→mata-mata, validação, gráfico determinístico, endpoints HTTP, paridade dos dicionários trilíngues e links dos READMEs), regenera `assets/grafico.svg` e compara byte a byte, e então roda a demo e o exemplo de grupos.

## Privacidade

Tudo roda na sua máquina. O servidor escuta só em `127.0.0.1:17970`; sem requisições externas, sem CDN, sem contas e sem telemetria.

## Limites honestos

Regras de sorteio variam por federação: este construtor implementa o sorteio semeado clássico, grupos serpente e classificação 3/1/0, mas não gol fora de casa, confronto direto em mini-liga, ranking de melhores terceiros, eliminatória dupla ou sistema suíço. Confira o regulamento da sua competição antes de publicar um sorteio.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
