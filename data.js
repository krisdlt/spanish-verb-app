// Verb data. Persons follow the worksheet layout: yo, tu, el, nosotros, ellos
// (el = él/ella/usted, ellos = ellos/ellas/ustedes; vosotros omitted).
const VERBS = {
  hablar: {
    translation: "to speak",
    participioPresente: "hablando",
    participioPasado: "hablado",
    tenses: {
      presente: ["hablo", "hablas", "habla", "hablamos", "hablan"],
      preterito: ["hablé", "hablaste", "habló", "hablamos", "hablaron"],
      imperfecto: ["hablaba", "hablabas", "hablaba", "hablábamos", "hablaban"]
    }
  },
  comer: {
    translation: "to eat",
    participioPresente: "comiendo",
    participioPasado: "comido",
    tenses: {
      presente: ["como", "comes", "come", "comemos", "comen"],
      preterito: ["comí", "comiste", "comió", "comimos", "comieron"],
      imperfecto: ["comía", "comías", "comía", "comíamos", "comían"]
    }
  },
  vivir: {
    translation: "to live",
    participioPresente: "viviendo",
    participioPasado: "vivido",
    tenses: {
      presente: ["vivo", "vives", "vive", "vivimos", "viven"],
      preterito: ["viví", "viviste", "vivió", "vivimos", "vivieron"],
      imperfecto: ["vivía", "vivías", "vivía", "vivíamos", "vivían"]
    }
  },
  ser: {
    translation: "to be (permanent)",
    participioPresente: "siendo",
    participioPasado: "sido",
    tenses: {
      presente: ["soy", "eres", "es", "somos", "son"],
      preterito: ["fui", "fuiste", "fue", "fuimos", "fueron"],
      imperfecto: ["era", "eras", "era", "éramos", "eran"]
    }
  },
  estar: {
    translation: "to be (state/location)",
    participioPresente: "estando",
    participioPasado: "estado",
    tenses: {
      presente: ["estoy", "estás", "está", "estamos", "están"],
      preterito: ["estuve", "estuviste", "estuvo", "estuvimos", "estuvieron"],
      imperfecto: ["estaba", "estabas", "estaba", "estábamos", "estaban"]
    }
  },
  tener: {
    translation: "to have",
    participioPresente: "teniendo",
    participioPasado: "tenido",
    tenses: {
      presente: ["tengo", "tienes", "tiene", "tenemos", "tienen"],
      preterito: ["tuve", "tuviste", "tuvo", "tuvimos", "tuvieron"],
      imperfecto: ["tenía", "tenías", "tenía", "teníamos", "tenían"]
    }
  },
  ir: {
    translation: "to go",
    participioPresente: "yendo",
    participioPasado: "ido",
    tenses: {
      presente: ["voy", "vas", "va", "vamos", "van"],
      preterito: ["fui", "fuiste", "fue", "fuimos", "fueron"],
      imperfecto: ["iba", "ibas", "iba", "íbamos", "iban"]
    }
  },
  hacer: {
    translation: "to do / to make",
    participioPresente: "haciendo",
    participioPasado: "hecho",
    tenses: {
      presente: ["hago", "haces", "hace", "hacemos", "hacen"],
      preterito: ["hice", "hiciste", "hizo", "hicimos", "hicieron"],
      imperfecto: ["hacía", "hacías", "hacía", "hacíamos", "hacían"]
    }
  },
  poder: {
    translation: "to be able to / can",
    participioPresente: "pudiendo",
    participioPasado: "podido",
    tenses: {
      presente: ["puedo", "puedes", "puede", "podemos", "pueden"],
      preterito: ["pude", "pudiste", "pudo", "pudimos", "pudieron"],
      imperfecto: ["podía", "podías", "podía", "podíamos", "podían"]
    }
  },
  querer: {
    translation: "to want / to love",
    participioPresente: "queriendo",
    participioPasado: "querido",
    tenses: {
      presente: ["quiero", "quieres", "quiere", "queremos", "quieren"],
      preterito: ["quise", "quisiste", "quiso", "quisimos", "quisieron"],
      imperfecto: ["quería", "querías", "quería", "queríamos", "querían"]
    }
  },
  decir: {
    translation: "to say / to tell",
    participioPresente: "diciendo",
    participioPasado: "dicho",
    tenses: {
      presente: ["digo", "dices", "dice", "decimos", "dicen"],
      preterito: ["dije", "dijiste", "dijo", "dijimos", "dijeron"],
      imperfecto: ["decía", "decías", "decía", "decíamos", "decían"]
    }
  },
  ver: {
    translation: "to see",
    participioPresente: "viendo",
    participioPasado: "visto",
    tenses: {
      presente: ["veo", "ves", "ve", "vemos", "ven"],
      preterito: ["vi", "viste", "vio", "vimos", "vieron"],
      imperfecto: ["veía", "veías", "veía", "veíamos", "veían"]
    }
  },
  dar: {
    translation: "to give",
    participioPresente: "dando",
    participioPasado: "dado",
    tenses: {
      presente: ["doy", "das", "da", "damos", "dan"],
      preterito: ["di", "diste", "dio", "dimos", "dieron"],
      imperfecto: ["daba", "dabas", "daba", "dábamos", "daban"]
    }
  },
  saber: {
    translation: "to know (facts)",
    participioPresente: "sabiendo",
    participioPasado: "sabido",
    tenses: {
      presente: ["sé", "sabes", "sabe", "sabemos", "saben"],
      preterito: ["supe", "supiste", "supo", "supimos", "supieron"],
      imperfecto: ["sabía", "sabías", "sabía", "sabíamos", "sabían"]
    }
  },
  poner: {
    translation: "to put",
    participioPresente: "poniendo",
    participioPasado: "puesto",
    tenses: {
      presente: ["pongo", "pones", "pone", "ponemos", "ponen"],
      preterito: ["puse", "pusiste", "puso", "pusimos", "pusieron"],
      imperfecto: ["ponía", "ponías", "ponía", "poníamos", "ponían"]
    }
  },
  venir: {
    translation: "to come",
    participioPresente: "viniendo",
    participioPasado: "venido",
    tenses: {
      presente: ["vengo", "vienes", "viene", "venimos", "vienen"],
      preterito: ["vine", "viniste", "vino", "vinimos", "vinieron"],
      imperfecto: ["venía", "venías", "venía", "veníamos", "venían"]
    }
  },
  salir: {
    translation: "to leave / to go out",
    participioPresente: "saliendo",
    participioPasado: "salido",
    tenses: {
      presente: ["salgo", "sales", "sale", "salimos", "salen"],
      preterito: ["salí", "saliste", "salió", "salimos", "salieron"],
      imperfecto: ["salía", "salías", "salía", "salíamos", "salían"]
    }
  },
  traer: {
    translation: "to bring",
    participioPresente: "trayendo",
    participioPasado: "traído",
    tenses: {
      presente: ["traigo", "traes", "trae", "traemos", "traen"],
      preterito: ["traje", "trajiste", "trajo", "trajimos", "trajeron"],
      imperfecto: ["traía", "traías", "traía", "traíamos", "traían"]
    }
  },
  jugar: {
    translation: "to play",
    participioPresente: "jugando",
    participioPasado: "jugado",
    tenses: {
      presente: ["juego", "juegas", "juega", "jugamos", "juegan"],
      preterito: ["jugué", "jugaste", "jugó", "jugamos", "jugaron"],
      imperfecto: ["jugaba", "jugabas", "jugaba", "jugábamos", "jugaban"]
    }
  },
  pensar: {
    translation: "to think",
    participioPresente: "pensando",
    participioPasado: "pensado",
    tenses: {
      presente: ["pienso", "piensas", "piensa", "pensamos", "piensan"],
      preterito: ["pensé", "pensaste", "pensó", "pensamos", "pensaron"],
      imperfecto: ["pensaba", "pensabas", "pensaba", "pensábamos", "pensaban"]
    }
  }
};

// Each tense gets a fixed color from the palette, Connections-style,
// so the color stays attached to the tense as more are enabled later.
const TENSES = [
  { key: "presente", label: "Presente", shortLabel: "Presente", enabled: true, color: "blue" },
  { key: "preterito", label: "Pretérito (Pasado Simple)", shortLabel: "Pretérito", enabled: true, color: "orange" },
  { key: "imperfecto", label: "Pasado Imperfecto", shortLabel: "Imperfecto", enabled: true, color: "yellow" },
  { key: "futuro", label: "Futuro", shortLabel: "Futuro", enabled: false, color: "green" },
  { key: "subjuntivoPresente", label: "Subjuntivo Presente", shortLabel: "Subj. presente", enabled: false, color: "darkgreen" },
  { key: "imperativoAfirmativo", label: "Imperativo Afirmativo", shortLabel: "Imperativo +", enabled: false, color: "blue" },
  { key: "imperativoNegativo", label: "Imperativo Negativo", shortLabel: "Imperativo –", enabled: false, color: "orange" },
  { key: "condicional", label: "Condicional", shortLabel: "Condicional", enabled: false, color: "yellow" },
  { key: "subjuntivoImperfecto", label: "Subjuntivo Imperfecto", shortLabel: "Subj. imperfecto", enabled: false, color: "green" },
  { key: "subjuntivoPerfecto", label: "Subjuntivo Perfecto", shortLabel: "Subj. perfecto", enabled: false, color: "darkgreen" }
];

const PERSONS = ["Yo", "Tú", "Él / Ella / Ud.", "Nosotros", "Ellos / Ellas / Uds."];
const SHORT_PERSONS = ["yo", "tú", "él", "nosotros", "ellos"];

// Regular conjugation endings by tense, for the Practice reference view.
// Order matches PERSONS: yo, tú, él, nosotros, ellos.
const ENDING_RULES = {
  presente: {
    ar: ["o", "as", "a", "amos", "an"],
    er: ["o", "es", "e", "emos", "en"],
    ir: ["o", "es", "e", "imos", "en"]
  },
  preterito: {
    ar: ["é", "aste", "ó", "amos", "aron"],
    er: ["í", "iste", "ió", "imos", "ieron"],
    ir: ["í", "iste", "ió", "imos", "ieron"]
  },
  imperfecto: {
    ar: ["aba", "abas", "aba", "ábamos", "aban"],
    er: ["ía", "ías", "ía", "íamos", "ían"],
    ir: ["ía", "ías", "ía", "íamos", "ían"]
  }
};
