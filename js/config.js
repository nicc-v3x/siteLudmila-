/* =========================================================
   CONFIGURAÇÃO DO SITE — Dra. Ludmila Lopes
   Preencha os campos abaixo. Campo vazio = o item some do site
   (nada de "[preencher]" aparecendo para o visitante).
   Para ver o que ainda falta, use showPlaceholders: true.

   REGRA: só publique informações confirmadas pela profissional
   (CRO, formação, endereço, horários, telefone).
   ========================================================= */
window.SITE_CONFIG = {

  /* true = mostra, em destaque verde-água, os campos que ainda estão vazios (use só ao montar o site) */
  showPlaceholders: false,

  /* ---------- WhatsApp ----------
     Número em formato internacional, só dígitos, sem "+", espaços ou traços.
     Exemplo: 5511999999999  →  +55 (11) 99999-9999            */
  whatsappNumber: "5511965129292",

  /* Mensagens que já abrem preenchidas na conversa.
     Cada botão do site usa uma delas (default, treatments, talk, faq, location). */
  whatsappMessages: {
    default:    "Olá! Encontrei seu site e gostaria de agendar uma avaliação odontológica. Poderia me passar mais informações sobre os horários disponíveis?",
    treatments: "Olá! Encontrei seu site e gostaria de saber mais sobre os tratamentos odontológicos. Poderia me orientar?",
    talk:       "Olá! Encontrei seu site e gostaria de conversar sobre o atendimento. Poderia me ajudar com algumas dúvidas?",
    faq:        "Olá! Encontrei seu site e tenho algumas dúvidas antes de agendar uma consulta. Poderia me ajudar?",
    location:   "Olá! Encontrei seu site e gostaria de receber a localização do consultório e saber os horários de atendimento."
  },

  /* ---------- Instagram ----------
     Apenas o nome de usuário, sem @ e sem link. Exemplo: "dra.ludmilalopes" */
  instagramUser: "odontoguararema",   // sem @ (informado pelo cliente)

  /* ---------- Profissional ---------- */
  professional: {
    cro: "",             // Ex.: "CRO-SP 00000" (sigla do estado + número)
    formation: "",       // Ex.: "Graduação em Odontologia — Nome da instituição (ano de conclusão)"
    qualifications: []   // Ex.: ["Curso A — Instituição (ano)", "Curso B — Instituição (ano)"]
  },

  /* ---------- Endereço do consultório ---------- */
  address: {
    line: "Rua Francisco Freire, 66",   // Rua, número e complemento
    district: "BellaVita",              // Bairro
    city: "Guararema",                  // Cidade
    state: "SP",                        // UF
    zip: ""                             // CEP (opcional)
  },

  /* Segundo telefone de contato (aparece na seção Contato como link de ligação).
     Se também for WhatsApp, é só avisar que os botões podem passar a oferecer os dois. */
  secondaryPhone: "(12) 99621-1120",

  /* Horário de atendimento. Texto livre; use \n para quebrar linha.
     Ex.: "Segunda a sexta, das 8h às 18h\nSábado, das 8h às 12h" */
  hours: "Segunda a sexta: 9h às 19h\nSábado e domingo: fechado",

  /* Mesmo horário, no formato que o Google entende (dados estruturados / SEO local) */
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "19:00" }
  ],

  /* Opcional: texto exato para o Google Maps (nome do local + endereço).
     Se ficar vazio, o mapa usa o endereço acima. */
  mapsQuery: "",

  /* ---------- Endereço do site (opcional, melhora o SEO) ---------- */
  siteUrl: "",   // Ex.: "https://www.draludmilalopes.com.br"

  /* ---------- Estatísticas (opcional) ----------
     ID de medição do Google Analytics 4 (começa com G-). Vazio = desativado.
     Atenção: se ativar, avalie incluir aviso de cookies/consentimento (LGPD). */
  analytics: {
    gaMeasurementId: ""
  }
};
