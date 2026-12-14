# LoopForge

[![Release](https://img.shields.io/github/v/release/BrunoJimez/loopforge)](https://github.com/BrunoJimez/loopforge/releases/latest)
[![License: AGPL v3](https://img.shields.io/badge/license-AGPL--3.0--or--later-d4ff3f)](LICENSE)

**Loopstation de 8 faixas, workstation de DJ e estúdio de música algorítmica — com uma ponte local para agentes de IA.**

LoopForge roda inteiramente no seu computador (Web Audio + AudioWorklet) e sobe um
único serviço local para servir o app, expor uma API, conversar com o `opencode` e
publicar ferramentas **MCP**. Nenhum áudio sai da sua máquina.

![LoopForge — interface Perform](docs/screenshots/perform.png)

## Instalação fácil no Windows

1. Baixe o instalador na página de [releases](https://github.com/BrunoJimez/loopforge/releases/latest).
2. Execute **`LoopForge-Setup-1.0.0.exe`**. O instalador é de um clique e **cria automaticamente
   o atalho na Área de Trabalho** e no menu Iniciar. Não é preciso instalar Node.js.
3. Abra o atalho **LoopForge** e clique em **Ativar entrada** para liberar o microfone.

Se o Windows mostrar o aviso “Aplicativo não verificado”, clique em **Mais informações
→ Executar assim mesmo**. O instalador ainda não tem assinatura digital comercial.

Para desinstalar, use **Configurações → Aplicativos → LoopForge → Desinstalar**.

## Rodar a partir do código

```bash
git clone https://github.com/BrunoJimez/loopforge.git
cd loopforge
npm install
npm run dev        # app em http://127.0.0.1:5173 · ponte em 127.0.0.1:4700
# ou
npm run build && npm start   # app servido em http://127.0.0.1:4700
```

Requisitos do modo de desenvolvimento: **Node.js 20+** (testado com 22),
Chrome/Edge/Firefox recentes e um microfone, pickup ou interface de áudio. O áudio
só inicia após um clique (regra dos navegadores).

Para gerar o instalador:

```bash
npm run installer   # cria release\LoopForge-Setup-1.0.0.exe
```

Para abrir a versão desktop em desenvolvimento:

```bash
npm run build
npm run desktop
```

### Capturas

<details>
<summary>DJ, Algoritmos e Agente</summary>

| DJ | Algoritmos |
| --- | --- |
| ![DJ](docs/screenshots/dj.png) | ![Algoritmos](docs/screenshots/algo.png) |

| Agente |
| --- |
| ![Agente](docs/screenshots/agent.png) |

</details>

---

## O que tem dentro

### Perform — loopstation
- 8 faixas, loop global de 1–32 compassos, métrica de 2/4 a 7/4.
- Gravação quantizada (compasso, beat ou livre), count-in de 0–2 compassos e
  **overdub ilimitado** em camadas por faixa.
- Captura sample-accurate via AudioWorklet, com fase alinhada e playback travado
  no loop mesmo ao mudar o BPM.
- Por faixa: volume, pan, EQ de 3 bandas, sends de reverb/delay, mute, solo,
  reverse e desfazer camada.
- Master: filtro, drive, reverb, delay, volume, crossfader A/B, limiter com
  redução visível e medidor de pico.
- **Instrument Sense**: análise espectral contínua que estima a família do
  instrumento (voz, guitarra, baixo, teclas, sopro, bateria, sintetizador…),
  sugere um preset de canal, mostra confiança e afinador, e aprende perfis com
  o botão “Ensinar”. É heurístico e editável — não um classificador treinado.
- Reconhecimento de dispositivos: entradas de áudio (`getUserMedia`) e
  controladores MIDI (Web MIDI), quando disponíveis no navegador.
- **Link RigForge**: com o RigForge aberto no mesmo PC, o áudio do instrumento
  entra pelo `WS /ws/rig` como a entrada “RigForge (link)”, com ganho próprio,
  jitter buffer e compensação circular de latência na gravação.

### DJ — dois decks
- Carregue WAV, MP3, OGG ou FLAC direto do disco.
- Análise de BPM e tonalidade, waveform desenhada no canvas com energia por banda.
- Pitch, sync, EQ de 3 bandas, filtro, ganho, hot cues, loop de 4 beats e seek.
- Crossfader com curvas de potência iguais, sends de reverb e delay.
- Decks independentes do loopstation, ideais para tocar faixas longas entre takes.

### Algoritmos — Strudel
- Editor com destaque de sintaxe, numeração de linhas e `Ctrl+Enter` para avaliar.
- Strudel/Tidal embutido (vendored) — padrões, samples e mininotação do Tidal.
- Gerador de bases em techno, house, lo-fi, drum & bass, breaks, trap, afro
  house e ambient, em qualquer tom, com três densidades e semente reproduzível.
- O padrão roda em paralelo ao transporte; `setcpm(BPM/4)` alinha 1 ciclo a 1 compasso.
- Galeria de exemplos prontos para editar e tocar.

### Agente — opencode + MCP
- Chat dentro do app, com streaming em tempo real das respostas do agente.
- O agente roda localmente com `opencode run --format json --auto`, no diretório
  do projeto, e recebe ferramentas MCP para operar a mesa.
- Estado da sessão, histórico de atividade, sessão persistente e cancelamento.
- Endpoint MCP: `http://127.0.0.1:4700/mcp` (Streamable HTTP, stateless).
- Também há um shim stdio (`server/mcp-stdio.mjs`) para clientes que só falam stdio.

### Exportação
- **Mix WAV** 24-bit de todas as faixas.
- **Stems** WAV 24-bit, uma por faixa.
- **REC OUT**: captura a performance completa do master em WAV.
- **Projeto JSON**: transporte, canais, decks e código Strudel (sem áudio).

---

## Ponte local

O servidor (`server/index.mjs`) escuta apenas em **127.0.0.1** por padrão:

| Rota | Uso |
| --- | --- |
| `GET /` | app compilado (`dist/`) |
| `GET /api/health` | status da ponte |
| `GET /api/state` | último snapshot da sessão |
| `POST /api/command` | `{ "name": "...", "payload": {...} }` |
| `POST /api/ai` | execução síncrona do agente |
| `WS /ws` | app ↔ ponte (comandos, estado, streaming) |
| `WS /ws/rig` | RigForge ↔ ponte ↔ app (PCM do instrumento, comandos) |
| `POST /mcp` | ferramentas MCP (Streamable HTTP) |

Variáveis de ambiente: `PORT` (4700), `HOST` (127.0.0.1), `OPENCODE_BIN`,
`AI_TIMEOUT_MS`. O servidor **não tem autenticação** — não exponha a porta na rede.

### opencode

O arquivo `opencode.json` na raiz já registra a mesa:

```json
{
  "mcp": {
    "servers": {
      "loopforge": {
        "type": "remote",
        "url": "http://127.0.0.1:4700/mcp",
        "oauth": false
      }
    }
  }
}
```

Com a ponte e o app abertos:

```bash
opencode mcp list          # deve mostrar loopforge conectado
opencode run "leia o estado da mesa e sugira um arranjo"
```

O `AGENTS.md` na raiz dá ao agente as regras de convivência com o áudio ao vivo.

### Ferramentas MCP

`loopforge_get_state`, `loopforge_command`, `loopforge_play`, `loopforge_stop`,
`loopforge_set_bpm`, `loopforge_set_loop_bars`, `loopforge_record`,
`loopforge_set_track`, `loopforge_clear_track`, `loopforge_master_fx`,
`loopforge_deck_control`, `loopforge_load_deck`, `loopforge_strudel_eval`,
`loopforge_strudel_stop`, `loopforge_generate_pattern`, `loopforge_set_view`,
`loopforge_export_mix`, `loopforge_export_stems`,
`loopforge_capture_performance`, `loopforge_set_metronome`.

Também há o recurso `loopforge://state` e o prompt `session_report`.

---

## Atalhos

| Ação | Tecla |
| --- | --- |
| Play / pause | `Espaço` |
| Parar tudo | `Esc` |
| Gravar faixa selecionada | `R` |
| Selecionar faixa | `1`–`8` |
| Desfazer camada | `U` |
| Mute / solo | `M` / `S` |
| Inverter loop | `F` |
| Tap tempo | `T` |
| BPM − / + | `[` / `]` |
| Avaliar Strudel | `Ctrl` + `Enter` |
| Ajuda | `?` |

---

## Estrutura

```
src/
  core/          motor de áudio, gravação, FX, decks, análise, Strudel, WAV
  ui/            views Perform/DJ/Algoritmos/Agente, knobs, waveform, modais
  app.ts         shell, navegação, atalhos, exportações
  bridge.ts      cliente WebSocket da ponte
  commands.ts    registro de comandos usado pelo app, REST e MCP
  core/patterns.ts  gerador de padrões Strudel
server/
  index.mjs      servidor local: estático, API, WS, MCP e opencode
  mcp-stdio.mjs  shim stdio → MCP HTTP
public/
  worklets/      processador de gravação AudioWorklet
  vendor/strudel Strudel embutido
```

## Limitações honestas

- **Instrument Sense** é um perfilador espectral heurístico com aprendizado local.
  Ele acerta famílias e afinação em condições razoáveis, mas não substitui um
  classificador treinado; instrumentos muito processados ou ruidosos confundem.
- A detecção de BPM/tonalidade dos decks é estimativa (autocorrelação + perfil
  cromático), não uma análise comercial.
- Web MIDI depende do navegador e da permissão do usuário.
- O servidor é local e sem autenticação por design; não o exponha.
- O áudio do Strudel é gerado pelo motor do Strudel e não passa pelo master do
  LoopForge; para capturá-lo, use REC OUT na saída do sistema ou exporte o padrão.

## Licença

**AGPL-3.0-or-later**. Veja `LICENSE`.

Strudel é um projeto de Alex McLean e contribuidores. `opencode` é o agente local
usado na ponte. Marcas e samples de terceiros pertencem aos seus autores.
