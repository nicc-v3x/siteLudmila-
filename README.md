# Site — Dra. Ludmila Lopes · Odontologia Humanizada

Landing page em HTML, CSS e JavaScript puros (sem frameworks, sem build). Mobile-first, ~250 KB no total com fotos e fontes.

```
index.html          estrutura e textos
css/styles.css      identidade visual (paleta e fontes no topo do arquivo)
js/config.js        ⭐ TODOS os dados editáveis (WhatsApp, endereço, horários, CRO…)
js/main.js          menu, FAQ, mapa, links do WhatsApp, animações
assets/img/         fotos (WebP) + favicon
assets/fonts/       Manrope e DM Sans (hospedadas no próprio site)
```

## Já preenchido (a partir dos dados do cliente)

- **WhatsApp principal:** (11) 96512-9292 — alimenta todos os botões, com mensagem pronta por contexto.
- **Telefone:** (12) 99621-1120 — aparece em "Contato" como link de ligação. Se também for WhatsApp, é só trocar `secondaryPhone` por `whatsappNumber` em `js/config.js`.
- **Endereço:** Rua Francisco Freire, 66 — BellaVita, Guararema/SP (alimenta mapa, "Como chegar", rodapé e dados do Google).
- **Horários:** segunda a sexta, 9h às 19h; sábado e domingo fechado.
- **Instagram:** @odontoguararema — aparece em Contato e no rodapé, e entra nos dados do Google.
- **Fotos:** hero (Dra. com o letreiro), Sobre (atendimento), Acolhimento (recepção e sala de atendimento).

## Ainda falta o cliente informar (`js/config.js`)

Campos vazios ficam **ocultos** no site público (nada de texto de rascunho aparecendo para o paciente).
Para ver o que falta durante o desenvolvimento, use `showPlaceholders: true` — os itens aparecem destacados. O console do navegador também lista o que está vazio.

| Campo | Observação |
|---|---|
| `professional.cro` | Ex.: `CRO-SP 00000`. O CFO exige o número na publicidade — **informar antes de publicar**. |
| `professional.formation` / `qualifications` | Só o que a profissional confirmar. |
| `siteUrl` | Endereço final do site (dados estruturados para o Google). |
| `mapsQuery` | Opcional. Se o pino do mapa não cair exatamente na clínica, cole aqui o nome do local no Google Maps. |
| `analytics.gaMeasurementId` | ID `G-XXXX` do Google Analytics 4 (opcional). |

## Fotos

As fotos vieram de capturas de tela (~570–690 px de largura): funcionam no layout atual, mas **ficam macias em telas grandes ou de alta densidade**. Peça os arquivos originais à profissional e substitua em `assets/img/` mantendo os nomes:

| Arquivo | Onde aparece | Proporção |
|---|---|---|
| `dra-ludmila-hero.webp` | Topo da página | 4:3 · ideal 1200×900 px |
| `dra-ludmila-sobre.webp` | Seção Sobre | ~4:5 · ideal 1000×1250 px |
| `consultorio-recepcao.webp` | Acolhimento (foto grande) | 4:3 · ideal 1200×900 px |
| `consultorio-sala.webp` | Acolhimento (foto pequena) | 4:3 · ideal 900×675 px |

Use WebP ou JPG com até ~150 KB cada e atualize `width`/`height` e o `alt` no `index.html` se mudar a proporção.

**Atenção:** duas fotos mostram pessoas (paciente e funcionária). Confirme que há autorização de imagem antes de publicar — o CFO e a LGPD pedem consentimento.

## Checklist antes de publicar

- [ ] Informar o CRO (e, se houver, formação e qualificações) e conferir que nada importante ficou oculto.
- [ ] Conferir se o Instagram @odontoguararema é o perfil que a Dra. quer divulgar.
- [ ] Trocar as fotos pelos arquivos originais em alta resolução.
- [ ] Confirmar a autorização de imagem das pessoas que aparecem nas fotos.
- [ ] Conferir se o pino do mapa cai na clínica (abra a seção Contato e clique em "Como chegar").
- [ ] A profissional confirmar a lista de **tratamentos** (seção Tratamentos e FAQ).
- [ ] Revisar o texto-base da **Política de privacidade** (fim do `index.html`).
- [ ] Conferir o conteúdo com as normas de publicidade odontológica do CFO (sem promessa de resultado, sem "antes e depois", CRO visível).
- [ ] Descomentar `canonical` e adicionar `og:image` (1200×630) no `<head>`.
- [ ] Se ativar o Google Analytics, avaliar um aviso de cookies (LGPD).
- [ ] Search Console: colar a meta de verificação no `<head>` (há um comentário no lugar).

## Publicar

Qualquer hospedagem de site estático serve (Netlify, Vercel, Cloudflare Pages, GitHub Pages, Hostinger…): envie a pasta inteira.
Para testar localmente, rode `python3 -m http.server` dentro da pasta e abra `http://localhost:8000`.

## Notas de design

- Paleta teal (verde-azulado) tirada do letreiro e da cadeira das fotos. Todas as cores ficam no topo de `css/styles.css` (`--pro` é a cor da marca); trocar ali muda o site inteiro.
- Botão flutuante do WhatsApp: fica escondido enquanto os botões do topo estão na tela (não cobre o CTA) e aparece ao rolar. Cor teal da paleta; para o verde clássico, troque `--wa-float-bg` no CSS.
- `--pro-dark` (#14605E) é um tom derivado do teal da marca, usado em textos pequenos e hover para garantir contraste AA.
- Sem JavaScript, o conteúdo continua visível (menu, FAQ e botão flutuante); o JS só adiciona as interações e preenche os dados de `config.js`.
