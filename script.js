// ======================================
// 🚀 PROJETO FUTURO V6
// PARTE 1A
// ======================================

// =========================
// 🌍 ESTADO GLOBAL
// =========================

let state = {

  nome: "",

  avatar: "",

  estilo: "",

  objetivo: "",

  subcategoria: "",

  descricao: "",

  prazo: "",

  diagnostico: {},

  etapa: 0,

  xp: 0,

  nivel: 1,

  progresso: 0,

  checklist: [],

  conquistas: []

};

// =========================
// 💾 SALVAR
// =========================

function salvar() {

  localStorage.setItem(
    "projetoFuturoV6",
    JSON.stringify(state)
  );

}
function ganharXP(valor) {

  state.xp =
    (state.xp || 0) + valor;

  salvar();

}
// =========================
// 📂 CARREGAR
// =========================

function carregar() {

  const dados =
    localStorage.getItem("projetoFuturoV6");

  if (dados) {

    state = JSON.parse(dados);

  }

}

// =========================
// 🚀 INICIAR
// =========================

carregar();

// =========================
// 📺 TROCAR TELA
// =========================

function mostrarTela(id) {

  const telas = [

    "tela0",
    "tela1",
    "tela2",
    "tela3",
    "tela4",
    "telaDiagnostico",
    "tela5"

  ];

  telas.forEach(t => {

    const el = document.getElementById(t);

    if (el) {

      el.style.display = "none";

    }

  });

  document.getElementById(id).style.display =
    "block";

}

// =========================
// 🔄 RESTAURAR
// =========================

window.onload = function () {

  const mapa = {

    0: "tela0",
    1: "tela1",
    2: "tela2",
    3: "tela3",
    4: "tela4",
    5: "telaDiagnostico",
    6: "tela5"

  };

  mostrarTela(
    mapa[state.etapa] || "tela0"
  );

};

// =========================
// ⌨️ ENTER
// =========================

document.addEventListener(
  "keydown",
  function(e) {

    if (e.key !== "Enter") return;

    const mapa = {

      0: entrarSistema,
      1: continuar,
      2: continuarObjetivo,
      3: continuarDescricao,
      4: continuarPrazo

    };

    if (mapa[state.etapa]) {

      mapa[state.etapa]();

    }

  }
);

// =========================
// 🚀 ENTRAR
// =========================

function entrarSistema() {

  const nome =
    document
    .getElementById("nomeUsuario")
    .value
    .trim();

  if (nome.length < 2) {

    alert(
      "Digite um nome válido."
    );

    return;

  }

  state.nome = nome;

  state.etapa = 1;

  salvar();

  mostrarTela("tela1");

}

// =========================
// 🤖 AVATAR
// =========================

function selecionarAvatar(v) {

  state.avatar = v;

  document
  .getElementById(
    "avatarEscolhido"
  )
  .innerText = v;

  salvar();

}

// =========================
// 🎭 ESTILO
// =========================

function selecionarEstilo(v) {

  state.estilo = v;

  document
  .getElementById(
    "estiloEscolhido"
  )
  .innerText = v;

  salvar();

}

// =========================
// ➡️ CONTINUAR
// =========================

function continuar() {

  if (
    !state.avatar ||
    !state.estilo
  ) {

    alert(
      "Escolha avatar e estilo."
    );

    return;

  }

  state.etapa = 2;

  salvar();

  mostrarTela("tela2");

}
// ======================================
// 🚀 PROJETO FUTURO V6
// PARTE 1B
// ======================================

// =========================
// 🎯 SUBCATEGORIAS
// =========================

const subcategorias = {

  "💰 Financeira": [
    "💼 Ganhar dinheiro",
    "💰 Guardar dinheiro",
    "📈 Investir dinheiro",
    "🚀 Empreender"
  ],

  "📚 Estudos": [
    "🎓 ENEM",
    "🏫 Faculdade",
    "📖 Concurso",
    "🩺 Aprender profissão"
  ],

  "🎯 Pessoal": [
    "🧭 Disciplina",
    "🔁 Hábitos",
    "⏱ Rotina",
    "⚡ Produtividade"
  ],

  "🏠 Mudança": [
    "🏡 Morar sozinho",
    "👥 Morar com alguém",
    "📦 Planejar mudança",
    "💰 Organizar mudança"
  ]

};

// =========================
// 🎯 ESCOLHER OBJETIVO
// =========================

function selecionarObjetivo(v) {

  state.objetivo = v;

  state.subcategoria = "";

  document
    .getElementById("objetivoEscolhido")
    .innerText = v;

  abrirSubcategorias();

  salvar();

}

// =========================
// 📂 ABRIR SUBCATEGORIAS
// =========================

function abrirSubcategorias() {

  const box =
    document.getElementById("subcategoriasBox");

  if (!box) return;

  box.innerHTML = "";

  const lista =
    subcategorias[state.objetivo] || [];

  lista.forEach(item => {

    const div =
      document.createElement("div");
    div.className = "estilo";
    div.innerText = item;

    div.onclick = function() {

      state.subcategoria = item;

      document
        .getElementById("subcategoriaEscolhida")
        .innerText = "Selecionado: " + item;

      salvar();

    };

    box.appendChild(div);

  });

}

// =========================
// ➡️ CONTINUAR OBJETIVO
// =========================

function continuarObjetivo() {

  if (!state.objetivo) {

    alert(
      "Escolha uma meta."
    );

    return;

  }

  if (!state.subcategoria) {

    alert(
      "Escolha uma subcategoria."
    );

    return;

  }

  state.etapa = 3;

  salvar();

  mostrarTela("tela3");

}

// =========================
// 🔙 VOLTAR
// =========================

function voltarTela1() {

  state.etapa = 1;

  salvar();

  mostrarTela("tela1");

}

function voltarTela2() {

  state.etapa = 2;

  salvar();

  mostrarTela("tela2");

}

function voltarTela3() {

  state.etapa = 3;

  salvar();

  mostrarTela("tela3");

}

function voltarTela4() {

  state.etapa = 4;

  salvar();

  mostrarTela("tela4");

}

// =========================
// 🧠 DETECÇÃO INTELIGENTE
// =========================

const palavras = {

  "💰 Financeira": [
    "dinheiro",
    "renda",
    "investimento",
    "investir",
    "salário",
    "lucro",
    "patrimônio",
    "empresa",
    "negócio",
    "empreender"
  ],

  "📚 Estudos": [
    "enem",
    "faculdade",
    "curso",
    "estudar",
    "prova",
    "profissão",
    "facul",
    "universidade"
  ],

  "🎯 Pessoal": [
    "disciplina",
    "rotina",
    "hábito",
    "organização",
    "produtividade"
  ],

  "🏠 Mudança": [
    "aluguel",
    "casa",
    "apartamento",
    "cidade",
    "morar",
    "mudança"
  ]

};
// =========================
// 🔍 ANALISAR TEXTO
// =========================

function detectarCategoria(texto) {

  texto =
    texto.toLowerCase();

  let melhor = "";

  let pontos = -1;

  for (let cat in palavras) {

    let score = 0;

    palavras[cat].forEach(p => {

      if (texto.includes(p)) {

        score++;

      }

    });

    if (score > pontos) {

      pontos = score;

      melhor = cat;

    }

  }

  return {
    categoria: melhor,
    pontos
  };

}

// =========================
// 📝 CONTINUAR DESCRIÇÃO
// =========================

function continuarDescricao() {

  const texto =
    document
      .getElementById(
        "descricaoMeta"
      )
      .value
      .trim();

  if (texto.length < 8) {

    alert(
      "Explique melhor sua meta."
    );

    return;

  }

  const resultado =
    detectarCategoria(texto);

  if (
    resultado.categoria &&
    resultado.pontos >= 2 &&
    resultado.categoria !==
      state.objetivo
  ) {

    alert(
      "Sua descrição parece mais relacionada a " +
      resultado.categoria
    );

    return;

  }

  state.descricao = texto;

  state.etapa = 4;

  salvar();

  mostrarTela("tela4");

}

// =========================
// 📅 PRAZO
// =========================

function selecionarPrazo(v) {

  state.prazo = v;

  document
    .getElementById(
      "prazoEscolhido"
    )
    .innerText = v;

  salvar();

}

// =========================
// ➡️ CONTINUAR PRAZO
// =========================

function continuarPrazo() {

  if (!state.prazo) {

    alert(
      "Escolha um prazo."
    );

    return;

  }

  state.etapa = 5;

  salvar();

  mostrarTela(
    "telaDiagnostico"
  );

}
// ======================================
// 🚀 PROJETO FUTURO V6
// PARTE 1C
// ======================================

// =========================
// 📊 FINALIZAR DIAGNÓSTICO
// =========================

function finalizarDiagnostico() {

  const reserva =
    document.getElementById(
      "reservaFinanceira"
    ).value;

  const investe =
    document.getElementById(
      "jaInveste"
    ).value;

  const valor =
    document.getElementById(
      "valorMensal"
    ).value;

  if (
    !reserva ||
    !investe ||
    !valor
  ) {

    alert(
      "Preencha todas as informações."
    );

    return;

  }

  state.diagnostico = {

    reserva,

    investe,

    valor: Number(valor)

  };

  state.etapa = 6;

  salvar();

  gerarPlanoFinal();

}
// =========================
// 🧠 MENTOR
// =========================

function gerarMensagemMentor() {

  const avatar =
    state.avatar || "🤖 Mentor";

  if (
    state.estilo ===
    "🎯 Realista"
  ) {

    return (
      avatar +
      " | Seu plano está pronto. Agora o mais importante é executar."
    );

  }

  return (
    avatar +
    " | Cada passo concluído te aproxima da sua meta."
  );

}

// =========================
// 📋 CHECKLIST BASE
// =========================

function gerarChecklistBase() {

  let lista = [];

  if (
    state.objetivo ===
    "💰 Financeira"
  ) {

    lista = [

      "Definir valor objetivo",

      "Controlar gastos",

      "Guardar dinheiro",

      "Criar reserva",

      "Acompanhar evolução"

    ];

  }

  else if (
    state.objetivo ===
    "📚 Estudos"
  ) {

    lista = [

      "Definir área",

      "Montar rotina",

      "Estudar semanalmente",

      "Fazer simulados",

      "Acompanhar evolução"

    ];

  }

  else if (
    state.objetivo ===
    "🎯 Pessoal"
  ) {

    lista = [

      "Definir hábito",

      "Criar rotina",

      "Aplicar diariamente",

      "Registrar progresso",

      "Avaliar resultados"

    ];

  }

  else if (
    state.objetivo ===
    "🏠 Mudança"
  ) {

    lista = [

      "Planejar mudança",

      "Criar reserva",

      "Pesquisar moradia",

      "Organizar documentos",

      "Executar mudança"

    ];

  }

  state.checklist = lista.map(item => {

    return {

      texto: item,

      concluido: false

    };

  });

}
// =========================
// 📊 PROGRESSO
// =========================

function atualizarProgresso() {

  if (
    !state.checklist ||
    state.checklist.length === 0
  ) {

    state.progresso = 0;

    return;

  }

  const feitas =
    state.checklist.filter(
      item => item.concluido
    ).length;

  state.progresso =
    Math.round(
      (
        feitas /
        state.checklist.length
      ) * 100
    );

}

// =========================
// ⭐ XP
// =========================

function atualizarXP() {

  const feitas =
    state.checklist.filter(
      item => item.concluido
    ).length;

  state.xp = feitas * 20;

  state.nivel =
    Math.floor(
      state.xp / 100
    ) + 1;

}

// =========================
// 📈 BARRA XP
// =========================

function gerarBarraXP() {

  return `

  <div
    style="
      margin-top:15px;
    "
  >

    <p>
      ⭐ Nível:
      ${state.nivel}
    </p>

    <div
      style="
        width:100%;
        background:#333;
        height:15px;
        border-radius:8px;
      "
    >

      <div
        style="
          width:${state.progresso}%;
          background:#00ff88;
          height:15px;
          border-radius:8px;
        "
      ></div>

    </div>

    <p>
      ${state.progresso}% concluído
    </p>

  </div>

  `;

}
// =========================
// 🚀 GERAR PLANO
// =========================

function gerarPlanoFinal() {

  if (
    !state.checklist ||
    state.checklist.length === 0
  ) {

    gerarChecklistBase();

  }

  atualizarProgresso();

  atualizarXP();

  document
    .getElementById(
      "nomeMentor"
    )
    .innerText =
    state.estilo +
    " " +
    state.avatar;

  document
    .getElementById(
      "falaMentor"
    )
    .innerText =
    gerarMensagemMentor();

  let html = `

    <p>
      Meta:
      ${state.objetivo}
    </p>

    <p>
      Foco:
      ${state.subcategoria}
    </p>

    <p>
      Descrição:
      ${state.descricao}
    </p>

    <p>
      Prazo:
      ${state.prazo}
    </p>

    <hr>

    <h3>
      📋 Primeiros Passos
    </h3>

  `;

  state.checklist.forEach(
    (item, index) => {

      html += `

      <div>

        <input
          type="checkbox"

          ${
            item.concluido
              ? "checked"
              : ""
          }

          onchange="
            concluirItem(
              ${index}
            )
          "
        >

        ${item.texto}

      </div>

      `;

    }
  );

  html += gerarBarraXP();

  html += `

    <hr>

    <p>

      🔒 Seus dados ficam
      apenas neste dispositivo.

      Nenhuma informação é
      compartilhada.

    </p>

  `;

  document
    .getElementById(
      "resultadoPlano"
    )
    .innerHTML = html;

  mostrarTela(
    "tela5"
  );

}
// =========================
// ✅ CHECKLIST
// =========================

function concluirItem(index) {

  state.checklist[
    index
  ].concluido =
    !state.checklist[
      index
    ].concluido;

  atualizarProgresso();

  atualizarXP();

  salvar();

  gerarPlanoFinal();

}

// =========================
// 🔄 REINICIAR
// =========================

function reiniciarJornada() {

  if (
    !confirm(
      "Deseja apagar toda a jornada?"
    )
  ) {

    return;

  }

  localStorage.removeItem(
    "projetoFuturoV6"
  );

alert("Jornada apagada.");

}
// ======================================
// 🚀 V6 PARTE 2A
// SUBCATEGORIAS AVANÇADAS
// ======================================

const subcategoriasAvancadas = {

  "💰 Financeira": [

    "💼 Conseguir emprego",
    "📈 Investir dinheiro",
    "💰 Guardar dinheiro",
    "🏪 Abrir negócio",
    "🚀 Construir patrimônio"

  ],

  "📚 Estudos": [

    "🎓 Entrar na faculdade",
    "📖 Passar em concurso",
    "🧠 Melhorar notas",
    "💻 Aprender profissão",
    "🏆 Preparação para ENEM"

  ],

  "🎯 Pessoal": [

    "🧭 Disciplina",
    "🔁 Criar hábitos",
    "⚡ Produtividade",
    "⏰ Organização",
    "🎯 Definir objetivo de vida"

  ],

  "🏠 Mudança": [

    "🏡 Morar sozinho",
    "👥 Morar com alguém",
    "📦 Planejar mudança",
    "🚚 Trocar de cidade",
    "💰 Organizar custos"

  ]

};
function abrirSubcategorias() {

  const box =
    document.getElementById(
      "subcategoriasBox"
    );

  if (!box) {

    console.log(
      "ERRO: subcategoriasBox não encontrado"
    );

    return;
  }

  box.innerHTML = "";

  const lista =
    subcategoriasAvancadas?.[
      state.objetivo
    ] || [];

  console.log(
    "Objetivo:",
    state.objetivo
  );

  console.log(
    "Lista:",
    lista
  );

  lista.forEach(item => {

    const div =
      document.createElement("div");

    div.className =
      "estilo";

    div.innerText =
      item;

    div.onclick =
      function () {

        console.log(
          "Clicou:",
          item
        );

        state.subcategoria =
          item;

        const texto =
          document.getElementById(
            "subcategoriaEscolhida"
          );

        if (texto) {

          texto.innerText =
            "Selecionado: " +
            item;

        } else {

          console.log(
            "ERRO: subcategoriaEscolhida não encontrado"
          );

        }

        salvar();

      };

    box.appendChild(div);

  });

}
// 🧠 DESCOBERTA DE OBJETIVO
// =====================================
function conselhoObjetivo() {

  if (
    state.subcategoria ===
    "🎯 Definir objetivo de vida"
  ) {

    return `

    Você ainda não sabe exatamente
    qual caminho seguir.

    Isso é normal.

    O primeiro passo é descobrir:

    • O que gosta de fazer

    • O que faz bem

    • O que gostaria de aprender

    • Como imagina sua vida em 5 anos

    `;

  }

  return "";

}
// ======================================
// 💰 EXPLICAÇÃO DE INVESTIMENTOS
// ======================================

function explicacaoInvestimentos() {

  if (
    state.objetivo !==
    "💰 Financeira"
  ) {

    return "";

  }

  return `

  <h3>
    📚 Entendendo investimentos
  </h3>

  <p>

  Investir significa colocar
  dinheiro para trabalhar
  por você.

  </p>

  <p>

  Exemplos simples:

  </p>

  <ul>

    <li>
      🏦 CDB
      (empresta dinheiro ao banco)
    </li>

    <li>
      📈 Ações
      (compra parte de empresas)
    </li>

    <li>
      💵 Tesouro
      (empresta ao governo)
    </li>

  </ul>

  <p>

  Não precisa saber tudo agora.

  O app irá ensinar aos poucos.

  </p>

  `;

}
// ======================================
// 💰 EXPLICAÇÃO DE INVESTIMENTOS
// ======================================

function explicacaoInvestimentos() {

  if (
    state.objetivo !==
    "💰 Financeira"
  ) {

    return "";

  }

  return `

  <h3>
    📚 Entendendo investimentos
  </h3>

  <p>

  Investir significa colocar
  dinheiro para trabalhar
  por você.

  </p>

  <p>

  Exemplos simples:

  </p>

  <ul>

    <li>
      🏦 CDB
      (empresta dinheiro ao banco)
    </li>

    <li>
      📈 Ações
      (compra parte de empresas)
    </li>

    <li>
      💵 Tesouro
      (empresta ao governo)
    </li>

  </ul>

  <p>

  Não precisa saber tudo agora.

  O app irá ensinar aos poucos.

  </p>

  `;

}
// ======================================
// 🏠 V6 PARTE 2D
// CHECKLISTS DE MUDANÇA
// ======================================

function checklistMudanca() {

  if (
    state.objetivo !== "🏠 Mudança"
  ) {
    return [];
  }

  // =====================
  // MORAR SOZINHO
  // =====================

  if (
    state.subcategoria ===
    "🏡 Morar sozinho"
  ) {

    return [

      "Pesquisar bairros",

      "Pesquisar aluguel",

      "Juntar valor de entrada",

      "Criar reserva de emergência",

      "Geladeira",

      "Fogão",

      "Cama",

      "Colchão",

      "Guarda-roupa",

      "Panelas",

      "Pratos e copos",

      "Internet",

      "Energia elétrica",

      "Água",

      "Primeira compra do mercado"

    ];

  }

  // =====================
  // MORAR COM ALGUÉM
  // =====================

  if (
    state.subcategoria ===
    "👥 Morar com alguém"
  ) {

    return [

      "Definir quem vai morar junto",

      "Combinar divisão das contas",

      "Combinar regras da casa",

      "Pesquisar aluguel",

      "Juntar reserva financeira",

      "Separar móveis compartilhados",

      "Organizar internet",

      "Organizar energia",

      "Organizar água",

      "Planejar mercado mensal"

    ];

  }

  // =====================
  // TROCAR DE CIDADE
  // =====================

  if (
    state.subcategoria ===
    "🚚 Trocar de cidade"
  ) {

    return [

      "Pesquisar cidade",

      "Pesquisar empregos",

      "Pesquisar custo de vida",

      "Pesquisar bairros",

      "Criar reserva financeira",

      "Planejar transporte",

      "Separar documentos",

      "Pesquisar moradia",

      "Planejar mudança física",

      "Organizar instalação"

    ];

  }

  // =====================
  // PLANEJAMENTO GERAL
  // =====================

  return [

    "Definir data da mudança",

    "Criar reserva",

    "Pesquisar moradia",

    "Separar documentos",

    "Planejar transporte"

  ];

}
// ======================================
// 🎓 V6 PARTE 3A
// SISTEMA DE PROFISSÕES
// ======================================

const profissaoChecklist = {

  "Fisioterapia": [

    "Concluir Ensino Médio",

    "Fazer ENEM ou Vestibular",

    "Pesquisar Faculdades",

    "Entrar na Faculdade",

    "Concluir disciplinas básicas",

    "Realizar estágios",

    "Concluir graduação",

    "Obter registro profissional",

    "Buscar primeiro emprego",

    "Continuar especializações"

  ],

  "Medicina": [

    "Concluir Ensino Médio",

    "Preparar para ENEM/Vestibular",

    "Entrar em Medicina",

    "Concluir ciclo básico",

    "Concluir internato",

    "Formar-se",

    "Obter CRM",

    "Realizar residência (opcional)",

    "Atuar profissionalmente"

  ],

  "Enfermagem": [

    "Concluir Ensino Médio",

    "Entrar na Faculdade",

    "Realizar estágios",

    "Concluir graduação",

    "Obter COREN",

    "Atuar profissionalmente"

  ],

  "Direito": [

    "Concluir Ensino Médio",

    "Entrar na Faculdade",

    "Realizar estágios",

    "Concluir graduação",

    "Passar na OAB",

    "Atuar profissionalmente"

  ],

  "Engenharia": [

    "Concluir Ensino Médio",

    "Entrar na Faculdade",

    "Concluir disciplinas",

    "Realizar estágios",

    "Formar-se",

    "Atuar profissionalmente"

  ]

};

// ======================================
// 🎓 GERAR CHECKLIST DA PROFISSÃO
// ======================================

function gerarPlanoProfissao(nomeProfissao) {

  if (
    !profissaoChecklist[nomeProfissao]
  ) {

    return [];

  }

  return profissaoChecklist[
    nomeProfissao
  ];

}

// ======================================
// 🧠 MENTOR DAS PROFISSÕES
// ======================================

function conselhoProfissao(nomeProfissao) {

  const mensagens = {

    "Fisioterapia":
      "Seu foco agora é construir o caminho até a graduação e experiência prática.",

    "Medicina":
      "É uma jornada longa, mas cada etapa concluída te aproxima do objetivo.",

    "Enfermagem":
      "A experiência prática será tão importante quanto a teoria.",

    "Direito":
      "Organização e constância serão fundamentais durante a faculdade.",

    "Engenharia":
      "Desenvolver raciocínio lógico e experiência prática será essencial."

  };

  return (
    mensagens[nomeProfissao] ||
    "Continue avançando uma etapa de cada vez."
  );

}
// ======================================
// 🎓 V6 PARTE 3B
// RECONHECIMENTO DE PROFISSÕES
// ======================================

const aliasesProfissoes = {

  "fisioterapia": "Fisioterapia",
  "fisioterapeuta": "Fisioterapia",

  "medicina": "Medicina",
  "medico": "Medicina",
  "médico": "Medicina",

  "enfermagem": "Enfermagem",
  "enfermeiro": "Enfermagem",
  "enfermeira": "Enfermagem",

  "direito": "Direito",
  "advogado": "Direito",
  "advogada": "Direito",

  "engenharia": "Engenharia",
  "engenheiro": "Engenharia",
  "engenheira": "Engenharia"

};

// ======================================
// 🔎 DETECTAR PROFISSÃO
// ======================================

function detectarProfissao(texto) {

  if (!texto) return null;

  texto = texto.toLowerCase();

  for (let palavra in aliasesProfissoes) {

    if (
      texto.includes(palavra)
    ) {

      return aliasesProfissoes[
        palavra
      ];

    }

  }

  return null;

}

// ======================================
// 📋 PLANO GENÉRICO
// ======================================

function planoProfissaoGenerico() {

  return [

    "Pesquisar sobre a profissão",

    "Entender requisitos",

    "Definir formação necessária",

    "Montar plano de estudos",

    "Buscar experiência prática",

    "Conseguir primeira oportunidade"

  ];

}

// ======================================
// 🧠 EXPLICAÇÃO SIMPLES
// ======================================

function explicarEtapa(etapa) {

  const explicacoes = {

    "Concluir Ensino Médio":
      "A maioria das profissões exige a conclusão do ensino médio.",

    "Fazer ENEM ou Vestibular":
      "É o caminho para entrar em muitas faculdades.",

    "Pesquisar Faculdades":
      "Ajuda a comparar custos, qualidade e localização.",

    "Entrar na Faculdade":
      "É o início oficial da formação profissional.",

    "Realizar estágios":
      "Permite aprender na prática e ganhar experiência.",

    "Concluir graduação":
      "É a etapa que garante sua formação.",

    "Obter registro profissional":
      "Algumas profissões exigem registro para trabalhar legalmente.",

    "Buscar primeiro emprego":
      "Momento de transformar o aprendizado em experiência profissional."

  };

  return (
    explicacoes[etapa] ||
    "Esta etapa é importante para avançar rumo ao seu objetivo."
  );

}

// ======================================
// 🚀 GERAR CAMINHO COMPLETO
// ======================================

function gerarCaminhoProfissional(textoUsuario) {

  const profissao =
    detectarProfissao(
      textoUsuario
    );

  let etapas = [];

  if (
    profissao &&
    profissaoChecklist[
      profissao
    ]
  ) {

    etapas =
      profissaoChecklist[
        profissao
      ];

  } else {

    etapas =
      planoProfissaoGenerico();

  }

  return etapas;

}

// ======================================
// 🧠 MENTOR EXPLICANDO
// ======================================

function mentorExplicaProfissao(textoUsuario) {

  const profissao =
    detectarProfissao(
      textoUsuario
    );

  if (!profissao) {

    return `
    Ainda não reconheci a profissão.
    Não tem problema.
    Vamos construir um plano geral
    até você definir melhor o objetivo.
    `;

  }

  return `
  Objetivo identificado:
  ${profissao}

  Vou acompanhar sua jornada
  até você chegar lá.
  Cada etapa concluída
  representa um avanço real
  na sua vida profissional.
  `;

}
// ======================================
// 🚀 V6 PARTE 3C
// METAS DE LONGO PRAZO
// ======================================

function gerarEtapasLongoPrazo() {

  let etapas = [];

  // =====================
  // FISIOTERAPIA
  // =====================

  if (
    state.descricao &&
    state.descricao.toLowerCase().includes("fisioterapia")
  ) {

    etapas = [

      {
        titulo: "Concluir Ensino Médio",
        concluido: false
      },

      {
        titulo: "Preparar para ENEM",
        concluido: false
      },

      {
        titulo: "Entrar na Faculdade",
        concluido: false
      },

      {
        titulo: "Concluir primeiros semestres",
        concluido: false
      },

      {
        titulo: "Fazer estágios",
        concluido: false
      },

      {
        titulo: "Formar-se",
        concluido: false
      },

      {
        titulo: "Primeiro emprego",
        concluido: false
      }

    ];

  }

  // =====================
  // PATRIMÔNIO
  // =====================

  else if (
    state.descricao &&
    state.descricao.toLowerCase().includes("patrim")
  ) {

    etapas = [

      {
        titulo: "Criar reserva financeira",
        concluido: false
      },

      {
        titulo: "Guardar primeiro valor",
        concluido: false
      },

      {
        titulo: "Criar rotina financeira",
        concluido: false
      },

      {
        titulo: "Aumentar renda",
        concluido: false
      },

      {
        titulo: "Construir patrimônio",
        concluido: false
      }

    ];

  }

  // =====================
  // PADRÃO
  // =====================

  else {

    etapas = [

      {
        titulo: "Definir objetivo",
        concluido: false
      },

      {
        titulo: "Criar plano",
        concluido: false
      },

      {
        titulo: "Executar primeiras ações",
        concluido: false
      },

      {
        titulo: "Manter consistência",
        concluido: false
      },

      {
        titulo: "Alcançar objetivo",
        concluido: false
      }

    ];

  }

  return etapas;

}

// ======================================
// 📊 PROGRESSO GERAL
// ======================================

function calcularProgressoLongoPrazo() {

  if (
    !state.etapasLongoPrazo ||
    state.etapasLongoPrazo.length === 0
  ) {
    return 0;
  }

  const concluidas =
    state.etapasLongoPrazo.filter(
      etapa => etapa.concluido
    ).length;

  return Math.round(
    (
      concluidas /
      state.etapasLongoPrazo.length
    ) * 100
  );

}

// ======================================
// 🧠 MENTOR DE LONGO PRAZO
// ======================================

function mensagemLongoPrazo() {

  const progresso =
    calcularProgressoLongoPrazo();

  if (progresso === 0) {

    return `
    Todo grande objetivo começa
    com o primeiro passo.
    `;
  }

  if (progresso < 50) {

    return `
    Você já saiu da ideia
    e entrou na execução.
    Continue.
    `;
  }

  if (progresso < 100) {

    return `
    Você está mais perto
    do objetivo do que estava
    quando começou.
    `;
  }

  return `
  Parabéns.
  Você concluiu todas
  as etapas planejadas.
  `;
}

// ======================================
// 💾 INICIAR ETAPAS
// ======================================

function iniciarLongoPrazo() {

  if (
    !state.etapasLongoPrazo
  ) {

    state.etapasLongoPrazo =
      gerarEtapasLongoPrazo();

    salvar();

  }

}
// ======================================
// 🚀 V6 PARTE 3D
// MICRO METAS
// ======================================

function gerarMicroMetas() {

  let metas = [];

  // =====================
  // FISIOTERAPIA
  // =====================

  if (
    state.descricao &&
    state.descricao
      .toLowerCase()
      .includes("fisioterapia")
  ) {

    metas = [

      "Pesquisar faculdades",

      "Resolver 10 questões",

      "Estudar 30 minutos",

      "Revisar erros",

      "Planejar semana"

    ];

  }

  // =====================
  // ENEM
  // =====================

  else if (

    state.descricao &&
    state.descricao
      .toLowerCase()
      .includes("enem")

  ) {

    metas = [

      "Resolver 10 questões",

      "Revisar conteúdo",

      "Anotar erros",

      "Estudar 30 minutos",

      "Fazer mini simulado"

    ];

  }

  // =====================
  // PATRIMÔNIO
  // =====================

  else if (

    state.descricao &&
    state.descricao
      .toLowerCase()
      .includes("patrim")

  ) {

    metas = [

      "Anotar gastos",

      "Evitar gasto impulsivo",

      "Guardar valor planejado",

      "Revisar orçamento",

      "Planejar próximo mês"

    ];

  }

  // =====================
  // MORAR SOZINHO
  // =====================

  else if (

    state.subcategoria ===
    "🏡 Morar sozinho"

  ) {

    metas = [

      "Pesquisar aluguel",

      "Pesquisar bairros",

      "Comparar custos",

      "Guardar dinheiro",

      "Planejar mudança"

    ];

  }

  // =====================
  // PADRÃO
  // =====================

  else {

    metas = [

      "Dar primeiro passo",

      "Pesquisar objetivo",

      "Criar planejamento",

      "Executar tarefa",

      "Registrar progresso"

    ];

  }

  return metas.map(item => {

    return {

      texto: item,

      concluido: false

    };

  });

}

// ======================================
// 📅 GERAR MICRO METAS
// ======================================

function iniciarMicroMetas() {

  if (
    !state.microMetas
  ) {

    state.microMetas =
      gerarMicroMetas();

    salvar();

  }

}

// ======================================
// 📊 PROGRESSO DAS MICRO METAS
// ======================================

function progressoMicroMetas() {

  if (
    !state.microMetas ||
    state.microMetas.length === 0
  ) {

    return 0;

  }

  const feitas =
    state.microMetas.filter(
      item => item.concluido
    ).length;

  return Math.round(

    (
      feitas /
      state.microMetas.length
    ) * 100

  );

}

// ======================================
// ✅ CONCLUIR MICRO META
// ======================================

function concluirMicroMeta(index) {

  state.microMetas[
    index
  ].concluido =
    !state.microMetas[
      index
    ].concluido;

  salvar();

}

// ======================================
// 🧠 MENTOR DAS MICRO METAS
// ======================================

function mentorMicroMetas() {

  const progresso =
    progressoMicroMetas();

  if (progresso === 0) {

    return `
    Ignore o objetivo final
    por enquanto.

    Concentre-se apenas
    na próxima tarefa.
    `;

  }

  if (progresso < 50) {

    return `
    Você já começou.

    Muitas pessoas nem
    chegam nessa fase.
    `;

  }

  if (progresso < 100) {

    return `
    Você está construindo
    resultado através da
    consistência.
    `;

  }

  return `
  Excelente.

  Todas as micro metas
  foram concluídas.
  `;

}

// ======================================
// 📋 HTML DAS MICRO METAS
// ======================================

function gerarHTMLMicroMetas() {

  if (
    !state.microMetas
  ) {

    iniciarMicroMetas();

  }

  let html = `

  <hr>

  <h3>
    🎯 Micro Metas
  </h3>

  `;

  state.microMetas.forEach(

    (item,index) => {

      html += `

      <div>

        <input

          type="checkbox"

          ${
            item.concluido
            ? "checked"
            : ""
          }

          onchange="
            concluirMicroMeta(
              ${index}
            );
            gerarPlanoFinal();
          "

        >

        ${item.texto}

      </div>

      `;

    }

  );

  html += `

  <p>

    📊 Progresso:
    ${progressoMicroMetas()}%

  </p>

  `;

  return html;

}
// ======================================
// 🚀 V6 PARTE 4A
// DIAGNÓSTICOS INTELIGENTES
// ======================================

const diagnosticosPorCategoria = {

  "💰 Financeira": [

    {
      pergunta:
        "Você possui reserva de emergência?",
      tipo: "simnao"
    },

    {
      pergunta:
        "Você possui dívidas atualmente?",
      tipo: "simnao"
    },

    {
      pergunta:
        "Quanto consegue guardar por mês?",
      tipo: "numero"
    },

    {
      pergunta:
        "Você já investe?",
      tipo: "simnao"
    },

    {
      pergunta:
        "Você entende onde seu dinheiro está investido?",
      tipo: "simnao"
    }

  ],

  "📚 Estudos": [

    {
      pergunta:
        "Qual seu nível atual?",
      tipo: "texto"
    },

    {
      pergunta:
        "Quantas horas consegue estudar por semana?",
      tipo: "numero"
    },

    {
      pergunta:
        "Já possui rotina de estudos?",
      tipo: "simnao"
    },

    {
      pergunta:
        "Qual matéria possui mais dificuldade?",
      tipo: "texto"
    }

  ],

  "🎯 Pessoal": [

    {
      pergunta:
        "Você possui rotina definida?",
      tipo: "simnao"
    },

    {
      pergunta:
        "Consegue manter hábitos por mais de 30 dias?",
      tipo: "simnao"
    },

    {
      pergunta:
        "Seu maior desafio hoje é disciplina ou organização?",
      tipo: "texto"
    }

  ],

  "🏠 Mudança": [

    {
      pergunta:
        "Pretende morar sozinho?",
      tipo: "simnao"
    },

    {
      pergunta:
        "Já possui reserva para mudança?",
      tipo: "simnao"
    },

    {
      pergunta:
        "Já possui móveis básicos?",
      tipo: "simnao"
    },

    {
      pergunta:
        "A mudança será para outra cidade?",
      tipo: "simnao"
    }

  ]

};

// ======================================
// 📋 OBTER PERGUNTAS
// ======================================

function obterDiagnosticoAtual() {

  return (
    diagnosticosPorCategoria[
      state.objetivo
    ] || []
  );

}

// ======================================
// 💾 RESPOSTAS
// ======================================

function iniciarDiagnosticoAvancado() {

  if (
    !state.respostasDiagnostico
  ) {

    state.respostasDiagnostico = {};

  }

}

// ======================================
// 🧠 ANALISAR RESULTADO
// ======================================

function analisarDiagnostico() {

  let analise = [];

  if (
    state.objetivo ===
    "💰 Financeira"
  ) {

    if (
      state.respostasDiagnostico[
        "Você possui reserva de emergência?"
      ] === "Não"
    ) {

      analise.push(
        "Criar reserva financeira deve ser prioridade."
      );

    }

    if (
      state.respostasDiagnostico[
        "Você possui dívidas atualmente?"
      ] === "Sim"
    ) {

      analise.push(
        "Reduzir dívidas pode acelerar seus resultados."
      );

    }

  }

  if (
    state.objetivo ===
    "📚 Estudos"
  ) {

    analise.push(
      "A constância costuma ser mais importante do que estudar muitas horas em um único dia."
    );

  }

  if (
    state.objetivo ===
    "🏠 Mudança"
  ) {

    analise.push(
      "Uma reserva financeira reduz muito os riscos da mudança."
    );

  }

  return analise;

}
// ======================================
// 🚀 V6 PARTE 4B
// GERAR DIAGNÓSTICO DINÂMICO
// ======================================

function renderizarDiagnostico() {

  iniciarDiagnosticoAvancado();

  const container =
    document.getElementById("diagnosticoDinamico");

  if (!container) return;

  container.innerHTML = "";

  const perguntas =
    obterDiagnosticoAtual();

  perguntas.forEach((item, index) => {

    let html = `
      <div style="
        margin-bottom:20px;
      ">
        <p>
          ${item.pergunta}
        </p>
    `;

    if (item.tipo === "simnao") {

      html += `
        <select
          id="diag_${index}"
        >
          <option value="">
            Selecione
          </option>

          <option>
            Sim
          </option>

          <option>
            Não
          </option>
        </select>
      `;

    }

    if (item.tipo === "numero") {

      html += `
        <input
          type="number"
          id="diag_${index}"
          placeholder="Digite um valor"
        >
      `;

    }

    if (item.tipo === "texto") {

      html += `
        <input
          type="text"
          id="diag_${index}"
          placeholder="Digite sua resposta"
        >
      `;

    }

    html += "</div>";

    container.innerHTML += html;

  });

}

// ======================================
// 💾 SALVAR RESPOSTAS
// ======================================

function salvarDiagnosticoAvancado() {

  const perguntas =
    obterDiagnosticoAtual();

  state.respostasDiagnostico = {};

  for (
    let i = 0;
    i < perguntas.length;
    i++
  ) {

    const campo =
      document.getElementById(
        "diag_" + i
      );

    if (!campo) continue;

    const valor =
      campo.value.trim();

    if (!valor) {

      alert(
        "Responda todas as perguntas."
      );

      return false;

    }

    state.respostasDiagnostico[
      perguntas[i].pergunta
    ] = valor;

  }

  salvar();

  return true;

}

// ======================================
// 🚀 INICIAR AO ABRIR DIAGNÓSTICO
// ======================================

function abrirTelaDiagnostico() {

  mostrarTela(
    "telaDiagnostico"
  );

  setTimeout(() => {

    renderizarDiagnostico();

  }, 100);

}
// ======================================
// 🚀 V6 PARTE 4C
// INTEGRAÇÃO DIAGNÓSTICO
// ======================================

// ----------------------
// PRAZO → DIAGNÓSTICO
// ----------------------

function continuarPrazo() {

  if (!state.prazo) {

    alert(
      "Escolha um prazo."
    );

    return;

  }

  state.etapa = 5;

  salvar();

  abrirTelaDiagnostico();

}

// ----------------------
// FINALIZAR DIAGNÓSTICO
// ----------------------

function finalizarDiagnostico() {

  const ok =
    salvarDiagnosticoAvancado();

  if (!ok) return;

  gerarPlanoFinal();

}

// ----------------------
// MENTOR ANALISA
// ----------------------

function gerarAnaliseMentor() {

  const dicas =
    analisarDiagnostico();

  if (
    !dicas ||
    dicas.length === 0
  ) {

    return `
      Você já possui uma boa base inicial.
      Agora o foco é executar o plano.
    `;

  }

  let texto = "";

  dicas.forEach(item => {

    texto += `
      <li>${item}</li>
    `;

  });

  return `
    <ul>
      ${texto}
    </ul>
  `;

}

// ----------------------
// PLANO FINAL MELHORADO
// ----------------------

const gerarPlanoFinalOriginal =
  gerarPlanoFinal;

gerarPlanoFinal = function() {

  gerarPlanoFinalOriginal();

  const resultado =
    document.getElementById(
      "resultadoPlano"
    );

  resultado.innerHTML += `

    <hr>

    <h3>
      🧠 Análise do Mentor
    </h3>

    ${gerarAnaliseMentor()}

  `;

};
// ======================================
// 🚀 V6 PARTE 5A
// PLANOS PERSONALIZADOS
// ======================================

function gerarPlanoPersonalizado() {

  let plano = [];

  // =====================
  // FINANCEIRA
  // =====================

  if (state.subcategoria === "💼 Ganhar dinheiro") {

    plano = [
      "Identificar fontes de renda atuais",
      "Aumentar habilidades profissionais",
      "Buscar oportunidades extras",
      "Criar meta de renda mensal",
      "Acompanhar evolução mensal"
    ];

  }

  if (state.subcategoria === "💰 Guardar dinheiro") {

    plano = [
      "Mapear gastos atuais",
      "Eliminar desperdícios",
      "Definir valor mensal para guardar",
      "Criar reserva de emergência",
      "Acompanhar progresso todo mês"
    ];

  }

  if (state.subcategoria === "📈 Investir dinheiro") {

    plano = [
      "Entender o que é reserva de emergência",
      "Aprender renda fixa e renda variável",
      "Definir perfil de risco",
      "Começar com pequenos valores",
      "Investir com regularidade"
    ];

  }

  if (state.subcategoria === "🚀 Empreender") {

    plano = [
      "Escolher área de atuação",
      "Validar ideia",
      "Conseguir primeiros clientes",
      "Controlar receitas e despesas",
      "Expandir gradualmente"
    ];

  }

  // =====================
  // ESTUDOS
  // =====================

  if (state.subcategoria === "🎓 ENEM / Faculdade") {

    plano = [
      "Identificar curso desejado",
      "Pesquisar nota necessária",
      "Montar cronograma de estudos",
      "Resolver simulados",
      "Fazer inscrição",
      "Acompanhar resultados"
    ];

  }

  if (state.subcategoria === "📖 Concurso") {

    plano = [
      "Escolher concurso",
      "Analisar edital",
      "Montar plano de estudos",
      "Resolver questões",
      "Revisar conteúdos",
      "Realizar prova"
    ];

  }

  if (state.subcategoria === "🧠 Reforço escolar") {

    plano = [
      "Identificar matérias com dificuldade",
      "Criar rotina semanal",
      "Revisar conteúdos antigos",
      "Resolver exercícios",
      "Acompanhar evolução"
    ];

  }

  if (state.subcategoria === "🎯 Aprender profissão") {

    plano = [
      "Escolher profissão",
      "Entender requisitos",
      "Buscar formação necessária",
      "Praticar habilidades",
      "Conseguir experiência"
    ];

  }

  // =====================
  // PESSOAL
  // =====================

  if (state.subcategoria === "🧭 Disciplina") {

    plano = [
      "Definir horários fixos",
      "Criar metas pequenas",
      "Eliminar distrações",
      "Acompanhar progresso",
      "Manter consistência"
    ];

  }

  if (state.subcategoria === "🔁 Hábitos") {

    plano = [
      "Escolher hábito principal",
      "Executar diariamente",
      "Registrar evolução",
      "Evitar interrupções",
      "Transformar em rotina"
    ];

  }

  if (state.subcategoria === "⏱ Rotina") {

    plano = [
      "Organizar horários",
      "Definir prioridades",
      "Criar agenda semanal",
      "Acompanhar execução",
      "Fazer ajustes"
    ];

  }

  if (state.subcategoria === "⚡ Produtividade") {

    plano = [
      "Definir tarefas prioritárias",
      "Eliminar desperdício de tempo",
      "Executar tarefas importantes primeiro",
      "Avaliar resultados",
      "Melhorar continuamente"
    ];

  }

  // =====================
  // MUDANÇA
  // =====================

  if (state.subcategoria === "🏡 Morar sozinho") {

    plano = [
      "Montar reserva financeira",
      "Pesquisar aluguel",
      "Separar dinheiro para caução",
      "Providenciar móveis básicos",
      "Planejar despesas mensais",
      "Realizar mudança"
    ];

  }

  if (state.subcategoria === "👥 Morar com alguém") {

    plano = [
      "Definir regras de convivência",
      "Dividir despesas",
      "Planejar orçamento",
      "Escolher moradia",
      "Organizar mudança"
    ];

  }

  if (state.subcategoria === "📦 Planejamento de mudança") {

    plano = [
      "Escolher local",
      "Pesquisar custos",
      "Montar reserva",
      "Organizar documentos",
      "Preparar transporte"
    ];

  }

  if (state.subcategoria === "💰 Organização financeira da mudança") {

    plano = [
      "Calcular custos totais",
      "Criar reserva específica",
      "Separar fundo para emergências",
      "Controlar gastos",
      "Executar mudança"
    ];

  }

  return plano;

}
// ======================================
// 🚀 V6 PARTE 5B
// CHECKLIST DE EXECUÇÃO
// ======================================

if (!state.checklist) {
  state.checklist = [];
}

// ======================================
// 📋 CRIAR CHECKLIST
// ======================================

function criarChecklistPlano() {

  const etapas =
    gerarPlanoPersonalizado();

  state.checklist = [];

  etapas.forEach(item => {

    state.checklist.push({
      texto: item,
      concluido: false
    });

  });

  salvar();

}

// ======================================
// 📋 MOSTRAR CHECKLIST
// ======================================

function mostrarChecklistPlano() {

  let container =
    document.getElementById(
      "checklistPlano"
    );

  if (!container) {

    container =
      document.createElement("div");

    container.id =
      "checklistPlano";

    container.style.marginTop =
      "20px";

    document
      .getElementById(
        "resultadoPlano"
      )
      .appendChild(container);

  }

  container.innerHTML =
    "<h3>🎯 Etapas da Jornada</h3>";

  state.checklist.forEach(
    (item, index) => {

      container.innerHTML += `

      <div style="
        margin:10px 0;
        padding:10px;
        background:#2a2a2a;
        border-radius:8px;
      ">

        <input
          type="checkbox"

          onchange="
          concluirEtapaPlano(${index})
          "

          ${
            item.concluido
              ? "checked"
              : ""
          }
        >

        ${item.texto}

      </div>

      `;

    }

  );

}

// ======================================
// ✅ CONCLUIR ETAPA
// ======================================

function concluirEtapaPlano(
  index
) {

  if (
    state.checklist[index]
      .concluido
  ) return;

  state.checklist[
    index
  ].concluido = true;

  ganharXP(20);

  salvar();

  mostrarChecklistPlano();

  verificarPlanoConcluido();

}

// ======================================
// 📊 PROGRESSO
// ======================================

function progressoPlano() {

  const total =
    state.checklist.length;

  const feitos =
    state.checklist.filter(
      item =>
      item.concluido
    ).length;

  return {
    total,
    feitos,
    porcentagem:
      Math.round(
        (feitos / total) *
        100
      ) || 0
  };

}

// ======================================
// 🏆 META CONCLUÍDA
// ======================================

function verificarPlanoConcluido() {

  const dados =
    progressoPlano();

  if (
    dados.total > 0 &&
    dados.feitos ===
    dados.total
  ) {

    ganharXP(100);

    alert(
      "🏆 Parabéns! Você concluiu sua jornada atual."
    );

  }

}

// ======================================
// 📊 MOSTRAR PROGRESSO
// ======================================

function mostrarProgressoPlano() {

  const dados =
    progressoPlano();

  let box =
    document.getElementById(
      "progressoPlano"
    );

  if (!box) {

    box =
      document.createElement(
        "div"
      );

    box.id =
      "progressoPlano";

    box.style.marginTop =
      "20px";

    document
      .getElementById(
        "resultadoPlano"
      )
      .prepend(box);

  }

  box.innerHTML = `

    <h3>
      📊 Progresso
    </h3>

    <p>

      ${dados.feitos}
      de
      ${dados.total}
      etapas concluídas

    </p>

    <div style="
      width:100%;
      background:#333;
      height:15px;
      border-radius:10px;
      overflow:hidden;
    ">

      <div style="
        width:${dados.porcentagem}%;
        height:100%;
        background:#00ff88;
      ">

      </div>

    </div>

    <p>
      ${dados.porcentagem}% concluído
    </p>

  `;

}
// ======================================
// 🚀 V6 PARTE 5C
// INTEGRAÇÃO TOTAL
// ======================================

// =========================
// 🧠 FALA DO MENTOR
// =========================

function gerarComentarioMentor() {

  const dados =
    progressoPlano();

  if (dados.porcentagem === 0) {

    return `
      Você já possui um plano.
      Agora precisa começar a agir.
    `;

  }

  if (dados.porcentagem < 25) {

    return `
      Ótimo começo.
      Pequenos avanços geram grandes resultados.
    `;

  }

  if (dados.porcentagem < 50) {

    return `
      Você já saiu da fase de planejamento.
      Continue consistente.
    `;

  }

  if (dados.porcentagem < 75) {

    return `
      Sua meta está ficando cada vez mais próxima.
      Continue firme.
    `;

  }

  if (dados.porcentagem < 100) {

    return `
      Falta pouco.
      Não abandone agora.
    `;

  }

  return `
    Parabéns.
    Você concluiu sua jornada atual.
  `;

}

// =========================
// 🧠 ATUALIZAR MENTOR
// =========================

function atualizarMentor() {

  const fala =
    document.getElementById(
      "falaMentor"
    );

  if (!fala) return;

  fala.innerText =
    gerarComentarioMentor();

}

// =========================
// 📋 PREPARAR CHECKLIST
// =========================

function prepararPlanoCompleto() {

  if (
    !state.checklist ||
    state.checklist.length === 0
  ) {

    criarChecklistPlano();

  }

  mostrarChecklistPlano();

  mostrarProgressoPlano();

  atualizarMentor();

}

// =========================
// 📊 OBSERVAR MUDANÇAS
// =========================

const atualizarTelaPlano =
  () => {

    mostrarChecklistPlano();

    mostrarProgressoPlano();

    atualizarMentor();

  };

// =========================
// 🔥 CONCLUIR ETAPA
// MELHORADO
// =========================

const concluirEtapaPlanoOriginal =
  concluirEtapaPlano;

concluirEtapaPlano =
function(index) {

  concluirEtapaPlanoOriginal(
    index
  );

  atualizarTelaPlano();

};

// =========================
// 📊 GERAR PLANO FINAL
// MELHORADO
// =========================

const gerarPlanoFinalOriginalV6 =
  gerarPlanoFinal;

gerarPlanoFinal =
function() {

  gerarPlanoFinalOriginalV6();

  prepararPlanoCompleto();

};

// =========================
// 🔄 RESTAURAR
// =========================

window.addEventListener(
  "load",
  () => {

    setTimeout(() => {

      if (
        state.etapa === 6
      ) {

        prepararPlanoCompleto();

      }

    }, 500);

  }
);
// ======================================
// 🚀 V6 PARTE 5D
// MARCOS DA JORNADA
// ======================================

if (!state.marcos) {
  state.marcos = [];
}

// ======================================
// 🏆 GERAR MARCOS
// ======================================

function gerarMarcosJornada() {

  state.marcos = [];

  // =====================
  // MUDANÇA
  // =====================

  if (
    state.subcategoria ===
    "🏡 Morar sozinho"
  ) {

    state.marcos = [

      {
        nome:
          "💰 Reserva criada",
        porcentagem: 25
      },

      {
        nome:
          "🏠 Moradia definida",
        porcentagem: 50
      },

      {
        nome:
          "📦 Estrutura pronta",
        porcentagem: 75
      },

      {
        nome:
          "🚀 Mudança realizada",
        porcentagem: 100
      }

    ];

  }

  // =====================
  // ENEM
  // =====================

  if (
    state.subcategoria ===
    "🎓 ENEM / Faculdade"
  ) {

    state.marcos = [

      {
        nome:
          "📚 Base construída",
        porcentagem: 25
      },

      {
        nome:
          "📝 Simulados realizados",
        porcentagem: 50
      },

      {
        nome:
          "🎯 Preparação avançada",
        porcentagem: 75
      },

      {
        nome:
          "🏆 Prova realizada",
        porcentagem: 100
      }

    ];

  }

  // =====================
  // GANHAR DINHEIRO
  // =====================

  if (
    state.subcategoria ===
    "💼 Ganhar dinheiro"
  ) {

    state.marcos = [

      {
        nome:
          "📈 Renda organizada",
        porcentagem: 25
      },

      {
        nome:
          "💵 Primeira evolução",
        porcentagem: 50
      },

      {
        nome:
          "🚀 Crescimento constante",
        porcentagem: 75
      },

      {
        nome:
          "🏆 Meta financeira atingida",
        porcentagem: 100
      }

    ];

  }

  salvar();

}

// ======================================
// 📊 MOSTRAR MARCOS
// ======================================

function mostrarMarcos() {

  let box =
    document.getElementById(
      "marcosJornada"
    );

  if (!box) {

    box =
      document.createElement(
        "div"
      );

    box.id =
      "marcosJornada";

    box.style.marginTop =
      "25px";

    document
      .getElementById(
        "resultadoPlano"
      )
      .appendChild(box);

  }

  const progresso =
    progressoPlano()
      .porcentagem;

  let html =
    "<h3>🏆 Marcos da Jornada</h3>";

  state.marcos.forEach(
    marco => {

      const concluido =
        progresso >=
        marco.porcentagem;

      html += `

      <div style="
        padding:10px;
        margin:8px 0;
        border-radius:8px;
        background:
        ${
          concluido
          ? "#1f3f1f"
          : "#2a2a2a"
        };
      ">

        ${
          concluido
          ? "✅"
          : "⬜"
        }

        ${marco.nome}

      </div>

      `;

    }

  );

  box.innerHTML = html;

}

// ======================================
// 🎉 DESBLOQUEAR MARCO
// ======================================

function verificarMarcos() {

  const progresso =
    progressoPlano()
      .porcentagem;

  state.marcos.forEach(
    marco => {

      const chave =
        "marco_" +
        marco.nome;

      if (
        progresso >=
        marco.porcentagem
      ) {

        if (
          !state[chave]
        ) {

          state[chave] =
            true;

          ganharXP(50);

          alert(
            "🏆 Novo marco alcançado:\n\n" +
            marco.nome
          );

        }

      }

    }

  );

  salvar();

}

// ======================================
// 🔄 ATUALIZAR
// ======================================

function atualizarMarcos() {

  mostrarMarcos();

  verificarMarcos();

}
// ======================================
// 🚀 V6 PARTE 5E
// INTEGRAÇÃO FINAL DA JORNADA
// ======================================

// =========================
// 🏆 PREPARAR MARCOS
// =========================

function prepararMarcos() {

  if (
    !state.marcos ||
    state.marcos.length === 0
  ) {

    gerarMarcosJornada();

  }

  mostrarMarcos();

}

// =========================
// 📊 DASHBOARD
// =========================

function atualizarDashboard() {

  mostrarProgressoPlano();

  atualizarMentor();

  atualizarMarcos();

}

// =========================
// 🚀 PREPARAR TUDO
// =========================

function prepararJornadaCompleta() {

  prepararPlanoCompleto();

  prepararMarcos();

  atualizarDashboard();

}

// =========================
// 📋 CONCLUIR ETAPA
// =========================

const concluirEtapaPlanoV6 =
  concluirEtapaPlano;

concluirEtapaPlano =
function(index) {

  concluirEtapaPlanoV6(
    index
  );

  atualizarDashboard();

};

// =========================
// 📊 GERAR PLANO
// =========================

const gerarPlanoFinalV6 =
  gerarPlanoFinal;

gerarPlanoFinal =
function() {

  gerarPlanoFinalV6();

  prepararJornadaCompleta();

};

// =========================
// 🔄 RESTAURAR
// =========================

window.addEventListener(
  "load",
  () => {

    setTimeout(() => {

      if (
        state.etapa === 6
      ) {

        prepararJornadaCompleta();

      }

    }, 600);

  }
);

// =========================
// 🎉 PRIMEIRA META
// =========================

function verificarPrimeiraMeta() {

  if (
    !state.primeiraMeta
  ) {

    state.primeiraMeta =
      true;

    ganharXP(50);

    alert(
      "🎉 Sua primeira jornada foi criada!"
    );

  }

  salvar();

}

// =========================
// 🚀 CHAMAR AUTOMÁTICO
// =========================

const prepararJornadaOriginal =
  prepararJornadaCompleta;

prepararJornadaCompleta =
function() {

  prepararJornadaOriginal();

  verificarPrimeiraMeta();

};
// ======================================
// 🚀 V7A
// PROFISSÕES INTELIGENTES
// ======================================

const profissaoPlanos = {

  "fisioterapeuta": [

    "Concluir Ensino Médio",
    "Realizar ENEM ou vestibular",
    "Pesquisar faculdades",
    "Analisar mensalidades ou bolsas",
    "Ingressar na faculdade",
    "Concluir estágios obrigatórios",
    "Formar-se",
    "Obter registro profissional",
    "Conseguir primeiros pacientes ou emprego"

  ],

  "programador": [

    "Aprender lógica de programação",
    "Aprender HTML",
    "Aprender CSS",
    "Aprender JavaScript",
    "Criar projetos próprios",
    "Montar portfólio",
    "Buscar primeiras oportunidades",
    "Conseguir experiência"

  ],

  "enfermeiro": [

    "Concluir Ensino Médio",
    "Realizar vestibular ou ENEM",
    "Ingressar em Enfermagem",
    "Realizar estágios",
    "Concluir graduação",
    "Obter registro profissional",
    "Buscar oportunidades"

  ],

  "professor": [

    "Concluir Ensino Médio",
    "Ingressar em licenciatura",
    "Realizar estágios",
    "Concluir graduação",
    "Obter habilitação profissional",
    "Buscar vagas"

  ]

};

// ======================================
// 🔍 DETECTAR PROFISSÃO
// ======================================

function detectarProfissao() {

  const texto =
    (
      state.descricao || ""
    ).toLowerCase();

  for (const nome in profissaoPlanos) {

    if (
      texto.includes(nome)
    ) {

      return nome;

    }

  }

  return null;

}

// ======================================
// 🎯 GERAR PLANO PROFISSIONAL
// ======================================

function gerarPlanoProfissional() {

  const profissao =
    detectarProfissao();

  if (!profissao) {

    return null;

  }

  return profissaoPlanos[
    profissao
  ];

}
// ======================================
// 🚀 V7B
// DETECÇÃO AVANÇADA DE PROFISSÕES
// ======================================

const palavrasProfissao = {

  fisioterapeuta: [
    "fisioterapeuta",
    "fisioterapia",
    "fisio",
    "clinica de fisioterapia",
    "trabalhar com fisioterapia"
  ],

  programador: [
    "programador",
    "programação",
    "desenvolvedor",
    "desenvolvimento",
    "criar sites",
    "criar aplicativos",
    "programar"
  ],

  enfermeiro: [
    "enfermeiro",
    "enfermagem",
    "hospital",
    "trabalhar em hospital"
  ],

  professor: [
    "professor",
    "dar aula",
    "lecionar",
    "educação"
  ]

};

// ======================================
// 🔍 NOVA DETECÇÃO
// ======================================

function detectarProfissao() {

  const texto =
    (state.descricao || "")
    .toLowerCase();

  for (const profissao in palavrasProfissao) {

    const lista =
      palavrasProfissao[profissao];

    for (const palavra of lista) {

      if (texto.includes(palavra)) {

        return profissao;

      }

    }

  }

  return null;

}
// ======================================
// 🚀 V7C
// PROFISSÕES DINÂMICAS
// ======================================

function gerarPlanoGenericoProfissao(nome) {

  return [

    "Entender como funciona a profissão",

    "Descobrir a formação necessária",

    "Pesquisar cursos ou faculdade",

    "Planejar custos",

    "Criar plano de estudos",

    "Iniciar formação",

    "Ganhar experiência prática",

    "Montar currículo",

    "Buscar primeiras oportunidades",

    "Conseguir atuação profissional"

  ];

}

// ======================================
// 🚀 DETECÇÃO LIVRE
// ======================================

function detectarProfissaoLivre() {

  const texto =
    (state.descricao || "")
    .toLowerCase();

  const gatilhos = [
    "quero ser",
    "sonho em ser",
    "pretendo ser",
    "trabalhar como"
  ];

  for (const gatilho of gatilhos) {

    if (texto.includes(gatilho)) {

      const partes =
        texto.split(gatilho);

      if (partes[1]) {

        return partes[1]
          .trim()
          .split(" ")[0];

      }

    }

  }

  return null;

}

// ======================================
// 🚀 NOVA GERAÇÃO
// ======================================

function obterPlanoProfissional() {

  const profissao =
    detectarProfissao();

  if (profissao) {

    return {
      nome: profissao,
      etapas: profissaoPlanos[profissao]
    };

  }

  const livre =
    detectarProfissaoLivre();

  if (livre) {

    return {
      nome: livre,
      etapas: gerarPlanoGenericoProfissao(livre)
    };

  }

  return null;

}
// ======================================
// 🚀 V7D
// MENTOR PROFISSIONAL INTELIGENTE
// ======================================

function obterMensagemProfissional() {

  const plano =
    obterPlanoProfissional();

  if (!plano) {

    return null;

  }

  const nome =
    plano.nome;

  const etapas =
    plano.etapas;

  let concluidas = 0;

  if (state.etapasConcluidas) {

    concluidas =
      state.etapasConcluidas;

  }

  const proxima =
    etapas[concluidas];

  if (!proxima) {

    return `🏆 Parabéns! Sua jornada para ${nome} está concluída. Continue evoluindo.`;

  }

  return `
🎯 Objetivo identificado: ${nome}

📍 Próximo passo:

${proxima}

Lembre-se: grandes objetivos são alcançados uma etapa por vez.
`;

}

// ======================================
// 🧠 ATUALIZAR MENTOR
// ======================================

const atualizarMentorOriginal =
  typeof atualizarMentor === "function"
  ? atualizarMentor
  : null;

atualizarMentor =
function() {

  if (
    atualizarMentorOriginal
  ) {

    atualizarMentorOriginal();

  }

  const mensagem =
    obterMensagemProfissional();

  if (!mensagem) {

    return;

  }

  const mentor =
    document.getElementById(
      "falaMentor"
    );

  if (mentor) {

    mentor.innerText =
      mensagem;

  }

};

// ======================================
// 📊 MOSTRAR JORNADA
// ======================================

function mostrarJornadaProfissional() {

  const plano =
    obterPlanoProfissional();

  if (!plano) {

    return;

  }

  let box =
    document.getElementById(
      "jornadaProfissional"
    );

  if (!box) {

    box =
      document.createElement(
        "div"
      );

    box.id =
      "jornadaProfissional";

    box.style.marginTop =
      "20px";

    document
      .getElementById(
        "resultadoPlano"
      )
      .appendChild(box);

  }

  let html =
    `<h3>🛣️ Caminho para ${plano.nome}</h3>`;

  plano.etapas.forEach(
    (etapa, i) => {

      html += `
      <div style="
        margin:8px 0;
        padding:10px;
        border-radius:8px;
        background:#2a2a2a;
      ">
      ${i + 1}. ${etapa}
      </div>
      `;

    }
  );

  box.innerHTML =
    html;

}

// ======================================
// 🚀 EXECUTAR AUTOMÁTICO
// ======================================

const prepararJornadaCompletaOriginalV7 =
  prepararJornadaCompleta;

prepararJornadaCompleta =
function() {

  prepararJornadaCompletaOriginalV7();

  mostrarJornadaProfissional();

  atualizarMentor();

};
// ======================================
// 🚀 V7E
// PROGRESSÃO REAL DA PROFISSÃO
// ======================================

// =========================
// 📊 ESTADO
// =========================

if (!state.etapasProfissao) {
  state.etapasProfissao = [];
}

// =========================
// 🏆 CONCLUIR ETAPA
// =========================

function concluirEtapaProfissao(indice) {

  if (
    state.etapasProfissao[indice]
  ) {
    return;
  }

  state.etapasProfissao[indice] = true;

  ganharXP(25);

  salvar();

  mostrarJornadaProfissional();

  atualizarMentor();

}

// =========================
// 📈 PROGRESSO
// =========================

function calcularProgressoProfissao() {

  const plano =
    obterPlanoProfissional();

  if (!plano) {

    return 0;

  }

  let concluidas = 0;

  plano.etapas.forEach(
    (_, i) => {

      if (
        state.etapasProfissao[i]
      ) {

        concluidas++;

      }

    }
  );

  return Math.round(
    (concluidas / plano.etapas.length)
    * 100
  );

}

// =========================
// 🛣️ JORNADA MELHORADA
// =========================

function mostrarJornadaProfissional() {

  const plano =
    obterPlanoProfissional();

  if (!plano) {

    return;

  }

  let box =
    document.getElementById(
      "jornadaProfissional"
    );

  if (!box) {

    box =
      document.createElement(
        "div"
      );

    box.id =
      "jornadaProfissional";

    box.style.marginTop =
      "20px";

    document
      .getElementById(
        "resultadoPlano"
      )
      .appendChild(box);

  }

  const progresso =
    calcularProgressoProfissao();

  let html = `

  <h3>
    🛣️ Caminho para ${plano.nome}
  </h3>

  <p>
    📊 Progresso:
    ${progresso}%
  </p>

  `;

  plano.etapas.forEach(
    (etapa, i) => {

      const feita =
        state.etapasProfissao[i];

      html += `

      <div style="
        background:
        ${feita
          ? '#14532d'
          : '#2a2a2a'};

        padding:12px;
        margin:8px 0;
        border-radius:10px;
      ">

      ${
        feita
        ? "✅"
        : "⬜"
      }

      ${etapa}

      <button
      onclick="
      concluirEtapaProfissao(${i})
      "
      style="
      margin-top:10px;
      ">

      ${
        feita
        ? "Concluído"
        : "Concluir"
      }

      </button>

      </div>

      `;

    }
  );

  // META COMPLETA

  if (
    progresso === 100
  ) {

    html += `

    <div style="
      margin-top:20px;
      padding:15px;
      border-radius:10px;
      background:#14532d;
    ">

    🏆 Jornada concluída!

    </div>

    `;

  }

  box.innerHTML = html;

}

// =========================
// 🧠 MENTOR EVOLUTIVO
// =========================

function obterMensagemProfissional() {

  const plano =
    obterPlanoProfissional();

  if (!plano) {

    return null;

  }

  const progresso =
    calcularProgressoProfissao();

  if (
    progresso === 100
  ) {

    return `
🏆 Parabéns!

Você concluiu todas as etapas planejadas.

Agora continue evoluindo e construindo experiência.
`;

  }

  let proxima = null;

  for (
    let i = 0;
    i < plano.etapas.length;
    i++
  ) {

    if (
      !state.etapasProfissao[i]
    ) {

      proxima =
        plano.etapas[i];

      break;

    }

  }

  return `
🎯 Objetivo: ${plano.nome}

📍 Próxima etapa:

${proxima}

📊 Progresso atual:

${progresso}%

Continue avançando.
`;

}
// ======================================
// 🚀 V8A
// MUDANÇA INTELIGENTE
// ======================================

const planosMudanca = {

  "🏡 Morar sozinho": {

    checklist: [

      "Criar reserva de emergência",

      "Pesquisar aluguel",

      "Separar dinheiro para caução",

      "Comprar cama",

      "Comprar fogão",

      "Comprar geladeira",

      "Comprar utensílios básicos",

      "Organizar contas mensais",

      "Planejar alimentação",

      "Realizar mudança"

    ]

  },

  "👥 Morar com alguém": {

    checklist: [

      "Definir quem irá morar junto",

      "Combinar divisão das contas",

      "Pesquisar aluguel",

      "Separar dinheiro inicial",

      "Comprar móveis necessários",

      "Organizar regras da casa",

      "Planejar despesas",

      "Realizar mudança"

    ]

  }

};

// ======================================
// 🏠 DETECTAR MUDANÇA
// ======================================

function obterPlanoMudanca() {

  if (
    state.objetivo !== "🏠 Mudança"
  ) {

    return null;

  }

  return planosMudanca[
    state.subcategoria
  ] || null;

}

// ======================================
// 📋 MOSTRAR CHECKLIST
// ======================================

function mostrarPlanoMudanca() {

  const plano =
    obterPlanoMudanca();

  if (!plano) {

    return;

  }

  let box =
    document.getElementById(
      "planoMudanca"
    );

  if (!box) {

    box =
      document.createElement(
        "div"
      );

    box.id =
      "planoMudanca";

    box.style.marginTop =
      "20px";

    document
      .getElementById(
        "resultadoPlano"
      )
      .appendChild(box);

  }

  let html =
    "<h3>🏠 Checklist da Mudança</h3>";

  plano.checklist.forEach(
    item => {

      html += `
      <div style="
      background:#2a2a2a;
      padding:10px;
      margin:8px 0;
      border-radius:8px;
      ">
      ⬜ ${item}
      </div>
      `;

    }
  );

  box.innerHTML = html;

}
// ======================================
// 🚀 V8B
// DIAGNÓSTICO DE MUDANÇA
// ======================================

if (!state.mudanca) {

  state.mudanca = {

    reserva: false,
    renda: false,
    moveis: false,
    transporte: false

  };

}

// ======================================
// 🏠 CALCULAR PREPARAÇÃO
// ======================================

function calcularPreparacaoMudanca() {

  let pontos = 0;

  if (state.mudanca.reserva)
    pontos++;

  if (state.mudanca.renda)
    pontos++;

  if (state.mudanca.moveis)
    pontos++;

  if (state.mudanca.transporte)
    pontos++;

  return Math.round(
    (pontos / 4) * 100
  );

}

// ======================================
// 📊 STATUS
// ======================================

function statusMudanca() {

  const valor =
    calcularPreparacaoMudanca();

  if (valor >= 90) {

    return "🟢 Muito preparado";

  }

  if (valor >= 60) {

    return "🟡 Preparação intermediária";

  }

  return "🔴 Preparação baixa";

}

// ======================================
// 📋 PAINEL
// ======================================

function mostrarDiagnosticoMudanca() {

  if (
    state.objetivo !==
    "🏠 Mudança"
  ) {

    return;

  }

  let box =
    document.getElementById(
      "diagnosticoMudanca"
    );

  if (!box) {

    box =
      document.createElement(
        "div"
      );

    box.id =
      "diagnosticoMudanca";

    box.style.marginTop =
      "20px";

    document
      .getElementById(
        "resultadoPlano"
      )
      .appendChild(box);

  }

  box.innerHTML = `

  <h3>
  📊 Preparação para Mudança
  </h3>

  <p>
  Status:
  ${statusMudanca()}
  </p>

  <label>
    <input
    type="checkbox"
    onchange="
    state.mudanca.reserva=this.checked;
    salvar();
    mostrarDiagnosticoMudanca();
    "
    ${
      state.mudanca.reserva
      ? "checked"
      : ""
    }>
    Possuo reserva financeira
  </label>

  <br><br>

  <label>
    <input
    type="checkbox"
    onchange="
    state.mudanca.renda=this.checked;
    salvar();
    mostrarDiagnosticoMudanca();
    "
    ${
      state.mudanca.renda
      ? "checked"
      : ""
    }>
    Possuo renda estável
  </label>

  <br><br>

  <label>
    <input
    type="checkbox"
    onchange="
    state.mudanca.moveis=this.checked;
    salvar();
    mostrarDiagnosticoMudanca();
    "
    ${
      state.mudanca.moveis
      ? "checked"
      : ""
    }>
    Possuo móveis básicos
  </label>

  <br><br>

  <label>
    <input
    type="checkbox"
    onchange="
    state.mudanca.transporte=this.checked;
    salvar();
    mostrarDiagnosticoMudanca();
    "
    ${
      state.mudanca.transporte
      ? "checked"
      : ""
    }>
    Possuo meio de transporte
  </label>

  <br><br>

  <p>
  📈 Nível de preparação:
  ${calcularPreparacaoMudanca()}%
  </p>

  `;

}
// ======================================
// 🔧 AUTO ATIVAR PAINÉIS DA MUDANÇA
// ======================================

setInterval(() => {

  const tela5 =
    document.getElementById("tela5");

  if (!tela5) return;

  if (tela5.style.display !== "none") {

    try {

      mostrarPlanoMudanca();

    } catch(e) {}

    try {

      mostrarDiagnosticoMudanca();

    } catch(e) {}

  }

}, 10000);
// ======================================
// 🚀 V8C
// ITENS ESSENCIAIS DA MUDANÇA
// ======================================

const itensMudanca = {

  "🏡 Morar sozinho": [

    {
      item: "🛏️ Cama e colchão",
      prioridade: 1,
      motivo: "Dormir bem é essencial."
    },

    {
      item: "🧊 Geladeira",
      prioridade: 1,
      motivo: "Conservar alimentos."
    },

    {
      item: "🍳 Fogão",
      prioridade: 1,
      motivo: "Preparar refeições."
    },

    {
      item: "🍽️ Panelas e talheres",
      prioridade: 1,
      motivo: "Uso diário."
    },

    {
      item: "🚿 Chuveiro",
      prioridade: 1,
      motivo: "Necessidade básica."
    },

    {
      item: "🪑 Mesa",
      prioridade: 2,
      motivo: "Organização."
    },

    {
      item: "👕 Guarda-roupa",
      prioridade: 2,
      motivo: "Organização pessoal."
    },

    {
      item: "🧺 Máquina de lavar",
      prioridade: 3,
      motivo: "Pode esperar um pouco."
    }

  ],

  "👥 Morar com alguém": [

    {
      item: "🛏️ Camas",
      prioridade: 1,
      motivo: "Necessidade básica."
    },

    {
      item: "🧊 Geladeira",
      prioridade: 1,
      motivo: "Uso coletivo."
    },

    {
      item: "🍳 Fogão",
      prioridade: 1,
      motivo: "Uso coletivo."
    },

    {
      item: "🍽️ Utensílios",
      prioridade: 1,
      motivo: "Uso diário."
    },

    {
      item: "🪑 Mesa",
      prioridade: 2,
      motivo: "Convivência."
    },

    {
      item: "📺 Televisão",
      prioridade: 3,
      motivo: "Pode esperar."
    }

  ]

};

// ======================================
// 📋 MOSTRAR ITENS
// ======================================

function mostrarItensEssenciaisMudanca() {

  if (
    state.objetivo !==
    "🏠 Mudança"
  ) {

    return;

  }

  const lista =
    itensMudanca[
      state.subcategoria
    ];

  if (!lista) {

    return;

  }

  let box =
    document.getElementById(
      "itensEssenciaisMudanca"
    );

  if (!box) {

    box =
      document.createElement(
        "div"
      );

    box.id =
      "itensEssenciaisMudanca";

    box.style.marginTop =
      "20px";

    document
      .getElementById(
        "resultadoPlano"
      )
      .appendChild(box);

  }

  let html =
  "<h3>🛒 Itens Essenciais</h3>";

  lista.forEach(item => {

    let prioridade = "";

    if (
      item.prioridade === 1
    ) {

      prioridade =
      "🔴 Comprar primeiro";

    } else if (
      item.prioridade === 2
    ) {

      prioridade =
      "🟡 Comprar depois";

    } else {

      prioridade =
      "🟢 Pode esperar";

    }

    html += `

    <div style="
      background:#2a2a2a;
      padding:12px;
      margin:8px 0;
      border-radius:10px;
    ">

      ${item.item}

      <br>

      ${prioridade}

      <br>

      <small>
      ${item.motivo}
      </small>

    </div>

    `;

  });

  box.innerHTML = html;

}
// ======================================
// 🔧 AUTO MOSTRAR ITENS
// ======================================

setInterval(() => {

  try {

    mostrarItensEssenciaisMudanca();

  } catch(e) {}

}, 15000);
// ======================================
// 🚀 V8D
// PRONTIDÃO PARA MUDANÇA
// ======================================

if (!state.prontidaoMudanca) {

  state.prontidaoMudanca = {

    reserva: false,
    renda: false,
    moradia: false,
    moveis: false,
    transporte: false

  };

}

// ======================================
// 📊 CALCULAR PRONTIDÃO
// ======================================

function calcularProntidaoMudanca() {

  let total = 0;

  if (state.prontidaoMudanca.reserva)
    total += 20;

  if (state.prontidaoMudanca.renda)
    total += 25;

  if (state.prontidaoMudanca.moradia)
    total += 25;

  if (state.prontidaoMudanca.moveis)
    total += 15;

  if (state.prontidaoMudanca.transporte)
    total += 15;

  return total;

}

// ======================================
// 🧠 MENSAGEM INTELIGENTE
// ======================================

function mensagemProntidaoMudanca() {

  const p =
    calcularProntidaoMudanca();

  if (p >= 90) {

    return "🟢 Você está muito próximo de conseguir realizar sua mudança com segurança.";

  }

  if (p >= 60) {

    return "🟡 Sua preparação está avançando bem, mas ainda existem pontos importantes para resolver.";

  }

  if (p >= 30) {

    return "🟠 Você começou a se preparar, mas ainda precisa fortalecer sua base.";

  }

  return "🔴 Ainda é cedo para pensar em mudar. Primeiro construa uma base mais sólida.";

}

// ======================================
// 📋 PAINEL
// ======================================

function mostrarProntidaoMudanca() {

  if (
    state.objetivo !==
    "🏠 Mudança"
  ) {

    return;

  }

  let box =
    document.getElementById(
      "prontidaoMudanca"
    );

  if (!box) {

    box =
      document.createElement(
        "div"
      );

    box.id =
      "prontidaoMudanca";

    box.style.marginTop =
      "20px";

    document
      .getElementById(
        "resultadoPlano"
      )
      .appendChild(box);

  }

  const p =
    calcularProntidaoMudanca();

  box.innerHTML = `

  <h3>
    🚀 Prontidão para Mudança
  </h3>

  <p>
    ${mensagemProntidaoMudanca()}
  </p>

  <label>
    <input
      type="checkbox"
      onchange="
      state.prontidaoMudanca.reserva=this.checked;
      salvar();
      mostrarProntidaoMudanca();
      "
      ${state.prontidaoMudanca.reserva ? "checked" : ""}
    >
    Possuo reserva financeira
  </label>

  <br><br>

  <label>
    <input
      type="checkbox"
      onchange="
      state.prontidaoMudanca.renda=this.checked;
      salvar();
      mostrarProntidaoMudanca();
      "
      ${state.prontidaoMudanca.renda ? "checked" : ""}
    >
    Possuo renda estável
  </label>

  <br><br>

  <label>
    <input
      type="checkbox"
      onchange="
      state.prontidaoMudanca.moradia=this.checked;
      salvar();
      mostrarProntidaoMudanca();
      "
      ${state.prontidaoMudanca.moradia ? "checked" : ""}
    >
    Já encontrei moradia
  </label>

  <br><br>

  <label>
    <input
      type="checkbox"
      onchange="
      state.prontidaoMudanca.moveis=this.checked;
      salvar();
      mostrarProntidaoMudanca();
      "
      ${state.prontidaoMudanca.moveis ? "checked" : ""}
    >
    Tenho os móveis essenciais
  </label>

  <br><br>

  <label>
    <input
      type="checkbox"
      onchange="
      state.prontidaoMudanca.transporte=this.checked;
      salvar();
      mostrarProntidaoMudanca();
      "
      ${state.prontidaoMudanca.transporte ? "checked" : ""}
    >
    Tenho transporte disponível
  </label>

  <br><br>

  <h3>
    📊 ${p}% preparado
  </h3>

  `;

}
// ======================================
// 🔧 AUTO EXIBIR PRONTIDÃO
// ======================================

setInterval(() => {

  try {

    mostrarProntidaoMudanca();

  } catch(e) {}

}, 2000);
// ======================================
// 🚀 V9A
// FINANCEIRO INTELIGENTE
// ======================================

const financeiroGuia = {

  "💵 Reserva de emergência": {

    explicacao:
      "Dinheiro separado para imprevistos.",

    etapas: [

      "Guardar primeiro valor",

      "Criar hábito de guardar",

      "Juntar 1 mês de despesas",

      "Juntar 3 meses de despesas",

      "Juntar 6 meses de despesas"

    ]

  },

  "📈 Investir dinheiro": {

    explicacao:
      "Fazer o dinheiro trabalhar para você.",

    etapas: [

      "Entender o básico",

      "Conhecer renda fixa",

      "Fazer primeiro investimento",

      "Investir regularmente",

      "Diversificar investimentos"

    ]

  },

  "🏠 Construir patrimônio": {

    explicacao:
      "Aumentar seus bens ao longo do tempo.",

    etapas: [

      "Organizar finanças",

      "Criar reserva",

      "Começar investimentos",

      "Aumentar patrimônio",

      "Consolidar patrimônio"

    ]

  },

  "💰 Ganhar dinheiro": {

    explicacao:
      "Aumentar sua renda.",

    etapas: [

      "Identificar fontes de renda",

      "Melhorar habilidades",

      "Aumentar ganhos",

      "Criar renda extra",

      "Escalar renda"

    ]

  },

  "🚀 Empreender": {

    explicacao:
      "Construir um negócio.",

    etapas: [

      "Validar ideia",

      "Planejar negócio",

      "Conseguir primeiros clientes",

      "Melhorar operação",

      "Expandir negócio"

    ]

  }

};
// ======================================
// 💰 OBTER GUIA FINANCEIRO
// ======================================

function obterPlanoFinanceiro() {

  if (
    state.objetivo !==
    "💰 Financeira"
  ) {

    return null;

  }

  return financeiroGuia[
    state.subcategoria
  ] || null;

}

// ======================================
// 📊 MOSTRAR GUIA
// ======================================

function mostrarPlanoFinanceiro() {

  const plano =
    obterPlanoFinanceiro();

  if (!plano) {

    return;

  }

  let box =
    document.getElementById(
      "planoFinanceiro"
    );

  if (!box) {

    box =
      document.createElement(
        "div"
      );

    box.id =
      "planoFinanceiro";

    box.style.marginTop =
      "20px";

    document
      .getElementById(
        "resultadoPlano"
      )
      .appendChild(box);

  }

  let html = `

  <h3>
    💰 Guia Financeiro
  </h3>

  <p>
    ${plano.explicacao}
  </p>

  `;

  plano.etapas.forEach(
    etapa => {

      html += `

      <div style="
      background:#2a2a2a;
      padding:10px;
      margin:8px 0;
      border-radius:8px;
      ">
      📍 ${etapa}
      </div>

      `;

    }
  );

  box.innerHTML = html;

}
// ======================================
// 🔧 AUTO EXIBIR FINANCEIRO
// ======================================

setInterval(() => {

  try {

    mostrarPlanoFinanceiro();

  } catch(e) {}

}, 2000);
// ======================================
// 🚀 V9B
// EDUCAÇÃO FINANCEIRA
// ======================================

const explicacoesFinanceiras = {

  "💵 Reserva de emergência": {

    titulo: "O que é reserva de emergência?",

    texto:
    "É um dinheiro guardado para imprevistos. Exemplo: conserto da moto, perda de renda ou despesas inesperadas."

  },

  "📈 Investir dinheiro": {

    titulo: "O que é investir?",

    texto:
    "Investir é colocar dinheiro em algo que pode gerar crescimento ao longo do tempo. Você não precisa entender tudo para começar a aprender."

  },

  "🏠 Construir patrimônio": {

    titulo: "O que é patrimônio?",

    texto:
    "Patrimônio é tudo o que você constrói ao longo da vida: dinheiro guardado, investimentos, imóveis, negócios e outros bens."

  },

  "💰 Ganhar dinheiro": {

    titulo: "O que é aumentar renda?",

    texto:
    "É encontrar formas de ganhar mais dinheiro através de trabalho, serviços, vendas ou outras fontes de renda."

  },

  "🚀 Empreender": {

    titulo: "O que é empreender?",

    texto:
    "É criar ou desenvolver um negócio que gera valor para outras pessoas e renda para você."

  }

};
// ======================================
// 📚 MOSTRAR EXPLICAÇÃO
// ======================================

function mostrarEducacaoFinanceira() {

  if (
    state.objetivo !== "💰 Financeira"
  ) {

    return;

  }

  const info =
    explicacoesFinanceiras[
      state.subcategoria
    ];

  if (!info) {

    return;

  }

  let box =
    document.getElementById(
      "educacaoFinanceira"
    );

  if (!box) {

    box =
      document.createElement(
        "div"
      );

    box.id =
      "educacaoFinanceira";

    box.style.marginTop =
      "20px";

    document
      .getElementById(
        "resultadoPlano"
      )
      .appendChild(box);

  }

  box.innerHTML = `

  <h3>
    📚 ${info.titulo}
  </h3>

  <p>
    ${info.texto}
  </p>

  <p>
    🤖 Seu mentor vai transformar assuntos difíceis em passos simples.
  </p>

  `;

}
// ======================================
// 🔧 AUTO EXIBIR EDUCAÇÃO
// ======================================

setInterval(() => {

  try {

    mostrarEducacaoFinanceira();

  } catch(e) {}

}, 2000);
// ======================================
// 🚀 V9C
// DIAGNÓSTICO FINANCEIRO
// ======================================

if (!state.financeiro) {

  state.financeiro = {

    dividas: false,
    reserva: false,
    investe: false,
    rendaFixa: false,
    valorMensal: 0

  };

}
// ======================================
// 📊 CALCULAR SITUAÇÃO
// ======================================

function calcularSituacaoFinanceira() {

  let pontos = 0;

  if (!state.financeiro.dividas)
    pontos += 25;

  if (state.financeiro.reserva)
    pontos += 25;

  if (state.financeiro.rendaFixa)
    pontos += 25;

  if (state.financeiro.investe)
    pontos += 25;

  return pontos;

}

// ======================================
// 📈 CLASSIFICAÇÃO
// ======================================

function statusFinanceiro() {

  const p =
    calcularSituacaoFinanceira();

  if (p >= 80) {

    return "🟢 Pronto para avançar";

  }

  if (p >= 50) {

    return "🟡 Construindo uma base financeira";

  }

  return "🔴 Organizar finanças primeiro";

}
// ======================================
// 🧠 ORIENTAÇÃO DO MENTOR
// ======================================

function orientacaoFinanceira() {

  const p =
    calcularSituacaoFinanceira();

  if (p >= 80) {

    return `
Você já possui uma base financeira interessante.

Agora o foco é aumentar patrimônio e continuar evoluindo.
`;

  }

  if (p >= 50) {

    return `
Você está no caminho certo.

Continue fortalecendo sua reserva e sua organização financeira.
`;

  }

  return `
Antes de pensar em investimentos avançados, construa uma base sólida.
`;

}
// ======================================
// 💰 PAINEL FINANCEIRO
// ======================================

function mostrarDiagnosticoFinanceiro() {

  if (
    state.objetivo !==
    "💰 Financeira"
  ) {

    return;

  }

  let box =
    document.getElementById(
      "diagnosticoFinanceiro"
    );

  if (!box) {

    box =
      document.createElement(
        "div"
      );

    box.id =
      "diagnosticoFinanceiro";

    box.style.marginTop =
      "20px";

    document
      .getElementById(
        "resultadoPlano"
      )
      .appendChild(box);

  }

  box.innerHTML = `

  <h3>
    💰 Diagnóstico Financeiro
  </h3>

  <p>
    ${statusFinanceiro()}
  </p>

  <p>
    ${orientacaoFinanceira()}
  </p>

  <label>
    <input
      type="checkbox"
      onchange="
      state.financeiro.dividas=this.checked;
      salvar();
      mostrarDiagnosticoFinanceiro();
      "
      ${state.financeiro.dividas ? "checked" : ""}
    >
    Possuo dívidas
  </label>

  <br><br>

  <label>
    <input
      type="checkbox"
      onchange="
      state.financeiro.reserva=this.checked;
      salvar();
      mostrarDiagnosticoFinanceiro();
      "
      ${state.financeiro.reserva ? "checked" : ""}
    >
    Possuo reserva de emergência
  </label>

  <br><br>

  <label>
    <input
      type="checkbox"
      onchange="
      state.financeiro.rendaFixa=this.checked;
      salvar();
      mostrarDiagnosticoFinanceiro();
      "
      ${state.financeiro.rendaFixa ? "checked" : ""}
    >
    Possuo renda estável
  </label>

  <br><br>

  <label>
    <input
      type="checkbox"
      onchange="
      state.financeiro.investe=this.checked;
      salvar();
      mostrarDiagnosticoFinanceiro();
      "
      ${state.financeiro.investe ? "checked" : ""}
    >
    Já faço investimentos
  </label>

  <br><br>

  <p>
    📊 Pontuação:
    ${calcularSituacaoFinanceira()}%
  </p>

  `;

}
// ======================================
// 🔧 AUTO EXIBIR
// ======================================

setInterval(() => {

  try {

    mostrarDiagnosticoFinanceiro();

  } catch(e) {}

}, 2000);
// ======================================
// 🚀 V9D
// CAMINHOS FINANCEIROS
// ======================================

const caminhosFinanceiros = {

  "💵 Reserva de emergência": {

    objetivo:
      "Criar segurança financeira",

    passos: [

      "Guardar o primeiro valor",

      "Guardar 1 mês de despesas",

      "Guardar 3 meses de despesas",

      "Guardar 6 meses de despesas",

      "Manter a reserva protegida"

    ]

  },

  "📈 Investir dinheiro": {

    objetivo:
      "Fazer o dinheiro crescer",

    passos: [

      "Aprender conceitos básicos",

      "Conhecer renda fixa",

      "Realizar primeiro investimento",

      "Investir todos os meses",

      "Diversificar investimentos"

    ]

  },

  "🏠 Construir patrimônio": {

    objetivo:
      "Aumentar seus bens ao longo da vida",

    passos: [

      "Organizar finanças",

      "Criar reserva",

      "Começar investimentos",

      "Acumular patrimônio",

      "Proteger patrimônio"

    ]

  },

  "💰 Ganhar dinheiro": {

    objetivo:
      "Aumentar renda",

    passos: [

      "Identificar oportunidades",

      "Melhorar habilidades",

      "Criar renda extra",

      "Aumentar ganhos",

      "Escalar renda"

    ]

  },

  "🚀 Empreender": {

    objetivo:
      "Construir um negócio",

    passos: [

      "Validar ideia",

      "Planejar negócio",

      "Conseguir clientes",

      "Melhorar processos",

      "Expandir operação"

    ]

  }

};
// ======================================
// 📊 MOSTRAR CAMINHO
// ======================================

function mostrarCaminhoFinanceiro() {

  if (
    state.objetivo !==
    "💰 Financeira"
  ) {

    return;

  }

  const caminho =
    caminhosFinanceiros[
      state.subcategoria
    ];

  if (!caminho) {

    return;

  }

  let box =
    document.getElementById(
      "caminhoFinanceiro"
    );

  if (!box) {

    box =
      document.createElement(
        "div"
      );

    box.id =
      "caminhoFinanceiro";

    box.style.marginTop =
      "20px";

    document
      .getElementById(
        "resultadoPlano"
      )
      .appendChild(box);

  }

  let html = `

  <h3>
    🎯 Seu Caminho Financeiro
  </h3>

  <p>
    Objetivo:
    ${caminho.objetivo}
  </p>

  `;

  caminho.passos.forEach(
    (passo, indice) => {

      html += `

      <div style="
      background:#2a2a2a;
      padding:10px;
      margin:8px 0;
      border-radius:8px;
      ">
      ${indice + 1}. ${passo}
      </div>

      `;

    }
  );

  box.innerHTML = html;

}
// ======================================
// 🔧 AUTO EXIBIR
// ======================================

setInterval(() => {

  try {

    mostrarCaminhoFinanceiro();

  } catch(e) {}

}, 2000);
// ======================================
// 🚀 V10A
// PROGRESSO DA JORNADA
// ======================================

if (!state.progressoJornada) {

  state.progressoJornada = [];

}

// ======================================
// 📊 INICIALIZAR
// ======================================

function iniciarProgressoJornada() {

  const caminho =
    caminhosFinanceiros[
      state.subcategoria
    ];

  if (!caminho) {

    return;

  }

  if (
    state.progressoJornada.length > 0
  ) {

    return;

  }

  caminho.passos.forEach(() => {

    state.progressoJornada.push(false);

  });

  salvar();

}
// ======================================
// 📈 CALCULAR PROGRESSO
// ======================================

function calcularProgressoJornada() {

  if (
    state.progressoJornada.length === 0
  ) {

    return 0;

  }

  let feitos =
    state.progressoJornada.filter(
      p => p
    ).length;

  return Math.round(
    (feitos /
      state.progressoJornada.length) * 100
  );

}
// ======================================
// ✅ CONCLUIR ETAPA
// ======================================

function concluirEtapaJornada(i) {

  if (
    state.progressoJornada[i]
  ) {

    return;

  }

  state.progressoJornada[i] = true;

  ganharXP(20);

  salvar();

  mostrarProgressoJornada();

}
// ======================================
// 🚀 PAINEL DA JORNADA
// ======================================

function mostrarProgressoJornada() {

  if (
    state.objetivo !==
    "💰 Financeira"
  ) {

    return;

  }

  iniciarProgressoJornada();

  const caminho =
    caminhosFinanceiros[
      state.subcategoria
    ];

  if (!caminho) {

    return;

  }

  let box =
    document.getElementById(
      "progressoJornada"
    );

  if (!box) {

    box =
      document.createElement(
        "div"
      );

    box.id =
      "progressoJornada";

    box.style.marginTop =
      "20px";

    document
      .getElementById(
        "resultadoPlano"
      )
      .appendChild(box);

  }

  let html = `

  <h3>
    🚀 Sua Jornada
  </h3>

  <p>
    Progresso:
    ${calcularProgressoJornada()}%
  </p>

  `;

  caminho.passos.forEach(
    (passo, i) => {

      html += `

      <div style="
      margin:10px 0;
      background:#2a2a2a;
      padding:10px;
      border-radius:8px;
      ">

      <label>

      <input
      type="checkbox"

      onchange="
      concluirEtapaJornada(${i})
      "

      ${
        state.progressoJornada[i]
        ? "checked"
        : ""
      }

      >

      ${passo}

      </label>

      </div>

      `;

    }
  );

  box.innerHTML = html;

}
// ======================================
// 🔧 AUTO EXIBIR
// ======================================

setInterval(() => {

  try {

    mostrarProgressoJornada();

  } catch(e) {}

}, 2000);
// ======================================
// 🚀 V10B
// MARCOS DA JORNADA
// ======================================

if (!state.marcosJornada) {

  state.marcosJornada = [];

}
// ======================================
// 🏆 VERIFICAR MARCOS
// ======================================

function verificarMarcosJornada() {

  const progresso =
    calcularProgressoJornada();

  const criarMarco = (nome) => {

    if (
      !state.marcosJornada.includes(nome)
    ) {

      state.marcosJornada.push(nome);

      ganharXP(50);

      alert(
        "🏆 Marco alcançado: " +
        nome
      );

    }

  };

  if (progresso >= 25)
    criarMarco("25% da Jornada");

  if (progresso >= 50)
    criarMarco("50% da Jornada");

  if (progresso >= 75)
    criarMarco("75% da Jornada");

  if (progresso >= 100)
    criarMarco("Objetivo Concluído");

  salvar();

}
// ======================================
// 🎉 MENSAGEM DO MENTOR
// ======================================

function mensagemMarco() {

  const progresso =
    calcularProgressoJornada();

  if (progresso >= 100) {

    return `
🎉 Você concluiu essa jornada.

Poucas pessoas chegam até aqui.
`;

  }

  if (progresso >= 75) {

    return `
🔥 Você está muito perto da linha de chegada.
`;

  }

  if (progresso >= 50) {

    return `
🚀 Metade do caminho já foi percorrida.
`;

  }

  if (progresso >= 25) {

    return `
👏 Você saiu da fase inicial.
`;

  }

  return `
🌱 Toda grande conquista começa com pequenos passos.
`;

}
// ======================================
// 📊 PAINEL DE MARCOS
// ======================================

function mostrarMarcosJornada() {

  if (
    state.objetivo !==
    "💰 Financeira"
  ) {

    return;

  }

  verificarMarcosJornada();

  let box =
    document.getElementById(
      "marcosJornada"
    );

  if (!box) {

    box =
      document.createElement(
        "div"
      );

    box.id =
      "marcosJornada";

    box.style.marginTop =
      "20px";

    document
      .getElementById(
        "resultadoPlano"
      )
      .appendChild(box);

  }

  let html = `

  <h3>
    🏆 Marcos da Jornada
  </h3>

  <p>
    ${mensagemMarco()}
  </p>

  `;

  state.marcosJornada.forEach(
    marco => {

      html += `

      <div style="
      background:#2a2a2a;
      padding:10px;
      margin:8px 0;
      border-radius:8px;
      ">
      ${marco}
      </div>

      `;

    }
  );

  box.innerHTML = html;

}
// ======================================
// 🔧 AUTO EXIBIR
// ======================================

setInterval(() => {

  try {

    mostrarMarcosJornada();

  } catch(e) {}

}, 2000);
// ======================================
// 🚀 V10C
// METAS SEMANAIS
// ======================================

if (!state.metasSemanais) {

  state.metasSemanais = [];

}
// ======================================
// 📅 GERAR METAS SEMANAIS
// ======================================

function gerarMetasSemanais() {

  if (
    state.metasSemanais.length > 0
  ) {

    return;

  }

  if (
    state.objetivo ===
    "💰 Financeira"
  ) {

    state.metasSemanais = [

      {
        texto:
        "Anotar gastos da semana",
        feito:false
      },

      {
        texto:
        "Guardar algum valor",
        feito:false
      },

      {
        texto:
        "Revisar sua meta financeira",
        feito:false
      }

    ];

  }

  salvar();

}
// ======================================
// ✅ CONCLUIR META
// ======================================

function concluirMetaSemanal(i) {

  if (
    state.metasSemanais[i].feito
  ) {

    return;

  }

  state.metasSemanais[i].feito =
    true;

  ganharXP(15);

  salvar();

  mostrarMetasSemanais();

}
// ======================================
// 📊 PROGRESSO SEMANAL
// ======================================

function progressoSemanal() {

  if (
    state.metasSemanais.length === 0
  ) {

    return 0;

  }

  let feitas =
    state.metasSemanais.filter(
      m => m.feito
    ).length;

  return Math.round(
    (feitas /
      state.metasSemanais.length) * 100
  );

}
// ======================================
// 📋 MOSTRAR METAS
// ======================================

function mostrarMetasSemanais() {

  if (
    state.objetivo !==
    "💰 Financeira"
  ) {

    return;

  }

  gerarMetasSemanais();

  let box =
    document.getElementById(
      "metasSemanais"
    );

  if (!box) {

    box =
      document.createElement(
        "div"
      );

    box.id =
      "metasSemanais";

    box.style.marginTop =
      "20px";

    document
      .getElementById(
        "resultadoPlano"
      )
      .appendChild(box);

  }

  let html = `

  <h3>
    📅 Metas da Semana
  </h3>

  <p>
    Progresso:
    ${progressoSemanal()}%
  </p>

  `;

  state.metasSemanais.forEach(
    (meta, i) => {

      html += `

      <div style="
      background:#2a2a2a;
      padding:10px;
      margin:8px 0;
      border-radius:8px;
      ">

      <label>

      <input
      type="checkbox"

      onchange="
      concluirMetaSemanal(${i})
      "

      ${
        meta.feito
        ? "checked"
        : ""
      }

      >

      ${meta.texto}

      </label>

      </div>

      `;

    }
  );

  box.innerHTML = html;

}
// ======================================
// 🔧 AUTO EXIBIR
// ======================================

setInterval(() => {

  try {

    mostrarMetasSemanais();

  } catch(e) {}

}, 2000);
// ======================================
// 🚀 V10D
// METAS SEMANAIS INTELIGENTES
// ======================================

const bancoMetasSemanais = {

  "💵 Reserva de emergência": [

    "Anotar gastos da semana",
    "Guardar algum valor",
    "Identificar despesas desnecessárias"

  ],

  "📈 Investir dinheiro": [

    "Aprender um conceito financeiro",
    "Pesquisar um investimento",
    "Revisar objetivo financeiro"

  ],

  "🏠 Construir patrimônio": [

    "Analisar patrimônio atual",
    "Guardar algum valor",
    "Planejar próximo passo"

  ],

  "💰 Ganhar dinheiro": [

    "Buscar oportunidade de renda",
    "Melhorar uma habilidade",
    "Planejar renda extra"

  ],

  "🚀 Empreender": [

    "Analisar uma ideia",
    "Pesquisar clientes",
    "Melhorar conhecimento de negócio"

  ]

};

// ======================================
// 🚀 V10E
// MENTOR ADAPTATIVO
// ======================================

function gerarMensagemMentor() {

  let msg = "";

  const nivel =
    state.nivel || 1;

  const xp =
    state.xp || 0;

  const progresso =
    calcularProgressoJornada
    ? calcularProgressoJornada()
    : 0;

  // NÍVEL

  if (nivel >= 10) {

    msg =
    "🔥 Você já acumulou bastante experiência. Continue avançando.";

  }

  else if (nivel >= 5) {

    msg =
    "🚀 Seu progresso está ficando cada vez mais consistente.";

  }

  else {

    msg =
    "🌱 Toda jornada começa com pequenos passos.";

  }

  return msg;

}
// ======================================
// 📊 COMPLEMENTO POR PROGRESSO
// ======================================

function mensagemProgressoMentor() {

  const progresso =
    calcularProgressoJornada
    ? calcularProgressoJornada()
    : 0;

  if (progresso >= 100) {
    return "🏆 Objetivo concluído.";
  }

  if (progresso >= 75) {
    return "🔥 Você está muito perto da conclusão.";
  }

  if (progresso >= 50) {
    return "🚀 Você já percorreu metade da jornada.";
  }

  if (progresso >= 25) {
    return "👏 Você saiu da fase inicial.";
  }

  return "📍 Continue avançando passo a passo.";
}
// ======================================
// 💰 COMPLEMENTO FINANCEIRO
// ======================================

function mensagemFinanceiraMentor() {

  if (
    state.objetivo !==
    "💰 Financeira"
  ) {
    return "";
  }

  if (
    state.financeiro &&
    state.financeiro.dividas
  ) {
    return "💡 Organize as dívidas antes de avançar.";
  }

  if (
    state.financeiro &&
    state.financeiro.reserva
  ) {
    return "✅ Sua reserva financeira já está evoluindo.";
  }

  return "💰 Continue fortalecendo sua base financeira.";
}
// ======================================
// 🤖 ATUALIZAR MENTOR
// ======================================

function atualizarMentorAdaptativo() {

  const fala =
    document.getElementById(
      "falaMentor"
    );

  if (!fala) {

    return;

  }

  let texto = "";

  texto += gerarMensagemMentor();

  texto += "<br><br>";

  texto += mensagemProgressoMentor();

  texto += "<br><br>";

  texto += mensagemFinanceiraMentor();

  fala.innerHTML = texto;

}
// ======================================
// 🔧 AUTOATUALIZAR
// ======================================

setInterval(() => {

  try {

    atualizarMentorAdaptativo();

  }

  catch(e) {}

}, 3000);
// ======================================
// 🚀 V10F
// HISTÓRICO DA JORNADA
// ======================================

if (!state.historicoJornada) {

  state.historicoJornada = [];

}
// ======================================
// 📝 REGISTRAR EVENTO
// ======================================

function registrarHistorico(texto) {

  if (!state.historicoJornada) {

    state.historicoJornada = [];

  }

  const agora = new Date();

  const data =

    agora.toLocaleDateString() +

    " " +

    agora.toLocaleTimeString();

  state.historicoJornada.unshift({

    data,
    texto

  });

  if (
    state.historicoJornada.length > 50
  ) {

    state.historicoJornada.pop();

  }

  salvar();

}
// ======================================
// 📊 MOSTRAR HISTÓRICO
// ======================================

function mostrarHistoricoJornada() {

  let box =
    document.getElementById(
      "historicoJornada"
    );

  if (!box) {

    box =
      document.createElement(
        "div"
      );

    box.id =
      "historicoJornada";

    box.style.marginTop =
      "20px";

    document
      .getElementById(
        "resultadoPlano"
      )
      .appendChild(box);

  }

  let html = `

  <h3>
    📜 Histórico da Jornada
  </h3>

  `;

  if (
    state.historicoJornada.length === 0
  ) {

    html += `
    <p>
    Nenhum evento registrado ainda.
    </p>
    `;

  }

  state.historicoJornada.forEach(
    evento => {

      html += `

      <div style="
      background:#2a2a2a;
      padding:10px;
      margin:8px 0;
      border-radius:8px;
      ">

      ${evento.data}

      <br>

      ${evento.texto}

      </div>

      `;

    }
  );

  box.innerHTML = html;

}
// ======================================
// 🏆 EVENTOS IMPORTANTES
// ======================================

function registrarSubidaNivel(nivel) {

  registrarHistorico(

    "🏆 Subiu para o nível " +
    nivel

  );

}

function registrarXP(valor) {

  registrarHistorico(

    "⭐ Ganhou " +
    valor +
    " XP"

  );

}

function registrarMissao(texto) {

  registrarHistorico(

    "✅ Missão concluída: " +
    texto

  );

}
// ======================================
// 🔧 AUTO EXIBIR
// ======================================

setInterval(() => {

  try {

    mostrarHistoricoJornada();

  }

  catch(e) {}

}, 3000);
// ======================================
// 🚀 V11A
// SISTEMA ANTI DUPLICAÇÃO
// ======================================

function criarPainelSeguro(id) {

  let painel =
    document.getElementById(id);

  if (!painel) {

    painel =
      document.createElement("div");

    painel.id = id;

    painel.style.marginTop =
      "20px";

    document
      .getElementById(
        "resultadoPlano"
      )
      .appendChild(painel);

  }

  return painel;

}
// ======================================
// 🧠 PAINEL SEGURO
// ======================================

function atualizarPainelSeguro(
  id,
  html
) {

  const painel =
    criarPainelSeguro(id);

  painel.innerHTML = html;

}
// ======================================
// 📊 CONTADOR DE PAINÉIS
// ======================================

function contarPaineis() {

  const total =
    document.querySelectorAll(
      "#resultadoPlano > div"
    ).length;

  return total;

}
// ======================================
// 🔍 DIAGNÓSTICO
// ======================================

function diagnosticoSistema() {

  console.log(
    "Painéis:",
    contarPaineis()
  );

  console.log(
    "XP:",
    state.xp
  );

  console.log(
    "Nível:",
    state.nivel
  );

}
// ======================================
// 🔍 DIAGNÓSTICO
// ======================================

function diagnosticoSistema() {

  console.log(
    "Painéis:",
    contarPaineis()
  );

  console.log(
    "XP:",
    state.xp
  );

  console.log(
    "Nível:",
    state.nivel
  );

}
// ======================================
// 🔧 AUTO DIAGNÓSTICO
// ======================================

setInterval(() => {

  try {

    diagnosticoSistema();

  }

  catch(e) {}

}, 30000);
// ======================================
// 🚀 V12A
// BANCO DE PROFISSÕES
// ======================================

const bancoProfissoes = {

  "Fisioterapeuta": {

    formacao:
    "Graduação em Fisioterapia",

    tempo:
    "4 a 5 anos",

    inicio:
    "Estudar biologia, anatomia e saúde",

    salario:
    "R$ 2.500 a R$ 8.000+"

  },

  "Programador": {

    formacao:
    "Curso técnico ou graduação",

    tempo:
    "6 meses a 4 anos",

    inicio:
    "Aprender lógica e programação",

    salario:
    "R$ 2.000 a R$ 15.000+"

  },

  "Enfermeiro": {

    formacao:
    "Graduação em Enfermagem",

    tempo:
    "4 a 5 anos",

    inicio:
    "Estudar biologia e saúde",

    salario:
    "R$ 3.000 a R$ 10.000+"

  },

  "Policial": {

    formacao:
    "Ensino médio ou superior dependendo do concurso",

    tempo:
    "1 a 3 anos de preparação",

    inicio:
    "Português, matemática e legislação",

    salario:
    "R$ 4.000 a R$ 20.000+"

  }

};
function escolherProfissao(nome) {

  state.profissao = nome;

  salvar();

}
function mostrarPlanoProfissao() {

  if (
    !state.profissao ||
    !bancoProfissoes[state.profissao]
  ) {

    return;

  }

  const p =
    bancoProfissoes[state.profissao];

  let html = `

  <h3>🎓 Carreira Escolhida</h3>

  <p>Profissão:
  ${state.profissao}</p>

  <p>Formação:
  ${p.formacao}</p>

  <p>Tempo:
  ${p.tempo}</p>

  <p>Primeiro passo:
  ${p.inicio}</p>

  <p>Faixa salarial:
  ${p.salario}</p>

  `;

  atualizarPainelSeguro(
    "painelProfissao",
    html
  );

}
setInterval(() => {

  try {

    mostrarPlanoProfissao();

  }

  catch(e) {}

}, 3000);
// ======================================
// 🚀 V13A
// DIFICULDADE DAS PROFISSÕES
// ======================================

const dificuldadeProfissao = {

  "Fisioterapeuta": "⭐⭐⭐⭐",

  "Programador": "⭐⭐⭐",

  "Enfermeiro": "⭐⭐⭐⭐",

  "Policial": "⭐⭐⭐"

};
// ======================================
// 📈 MERCADO DE TRABALHO
// ======================================

const mercadoProfissao = {

  "Fisioterapeuta":
  "Alta demanda em clínicas, hospitais e atendimentos particulares.",

  "Programador":
  "Mercado amplo com oportunidades presenciais e remotas.",

  "Enfermeiro":
  "Demanda constante em hospitais e unidades de saúde.",

  "Policial":
  "Entrada principalmente através de concursos públicos."

};
// ======================================
// 🛣️ PRÓXIMOS PASSOS
// ======================================

const passosProfissao = {

  "Fisioterapeuta": [

    "Estudar Biologia",
    "Estudar Anatomia",
    "Preparar-se para vestibular",
    "Entrar na faculdade"

  ],

  "Programador": [

    "Aprender lógica",
    "Aprender HTML",
    "Aprender JavaScript",
    "Criar projetos"

  ],

  "Enfermeiro": [

    "Estudar Biologia",
    "Preparar vestibular",
    "Entrar na faculdade",
    "Realizar estágios"

  ],

  "Policial": [

    "Melhorar condicionamento físico",
    "Português",
    "Matemática",
    "Preparação para concurso"

  ]

};
function mostrarDetalhesProfissao() {

  if (
    !state.profissao ||
    !bancoProfissoes[state.profissao]
  ) {

    return;

  }

  let html = `
 
  <h3>🎓 Evolução da Carreira</h3>

  <p>Dificuldade:
  ${dificuldadeProfissao[state.profissao]}</p>

  <p>Mercado:
  ${mercadoProfissao[state.profissao]}</p>

  <h4>📍 Próximos Passos</h4>
 
  `;

  passosProfissao[
    state.profissao
  ].forEach(passo => {

    html += `
      <p>✅ ${passo}</p>
    `;

  });

  atualizarPainelSeguro(
    "painelDetalhesProfissao",
    html
  );

}
setInterval(() => {

  try {

    mostrarDetalhesProfissao();

  }

  catch(e) {}

}, 3000);
// ======================================
// 🚀 V14A
// FACULDADE + ENEM
// ======================================

const faculdadeProfissao = {

  "Fisioterapeuta":
  "Graduação em Fisioterapia",

  "Enfermeiro":
  "Graduação em Enfermagem",

  "Programador":
  "Ciência da Computação, ADS ou Engenharia de Software",

  "Policial":
  "Depende do concurso escolhido"

};
const enemProfissao = {

  "Fisioterapeuta":
  "Nota geralmente média ou alta",

  "Enfermeiro":
  "Nota geralmente média",

  "Programador":
  "Varia conforme a faculdade",

  "Policial":
  "Normalmente concurso, não ENEM"

};
function mostrarPlanoFaculdade() {

  if (
    !state.profissao
  ) {

    return;

  }

  let html = `

  <h3>🎓 Caminho Acadêmico</h3>

  <p>
  Curso:
  ${faculdadeProfissao[state.profissao]}
  </p>

  <p>
  ENEM:
  ${enemProfissao[state.profissao]}
  </p>

  `;

  atualizarPainelSeguro(
    "painelFaculdade",
    html
  );

}
setInterval(() => {

  try {

    mostrarPlanoFaculdade();

  }

  catch(e) {}

}, 3000);
// ======================================
// 🚀 V14B
// MATÉRIAS PRIORITÁRIAS
// ======================================

const materiasProfissao = {

  "Fisioterapeuta": [
    "Biologia",
    "Química",
    "Redação",
    "Matemática"
  ],

  "Enfermeiro": [
    "Biologia",
    "Química",
    "Redação"
  ],

  "Programador": [
    "Matemática",
    "Lógica",
    "Redação"
  ],

  "Policial": [
    "Português",
    "Matemática",
    "Redação"
  ]

};
function mostrarPlanoEnem() {

  if (
    !state.profissao ||
    !materiasProfissao[state.profissao]
  ) {

    return;
  }

  let html = `
 
  <h3>📚 Plano ENEM</h3>

  <p>
  Matérias prioritárias para
  ${state.profissao}
  </p>

  `;

  materiasProfissao[
    state.profissao
  ].forEach(materia => {

    html += `
      <p>📖 ${materia}</p>
    `;

  });

  atualizarPainelSeguro(
    "painelEnem",
    html
  );

}
function conselhoEnemMentor() {

  if (
    !state.profissao
  ) {

    return;
  }

  let msg = "";

  switch(state.profissao) {

    case "Fisioterapeuta":

      msg =
      "🦉 Foque principalmente em Biologia e Redação.";

      break;

    case "Programador":

      msg =
      "🤖 Matemática e lógica serão fundamentais.";

      break;

    case "Enfermeiro":

      msg =
      "🧠 Biologia será sua principal aliada.";

      break;

    case "Policial":

      msg =
      "🎯 Português e Matemática são prioridade.";

      break;

  }

  atualizarPainelSeguro(
    "painelMentorEnem",
    `<h3>🤖 Conselho do Mentor</h3><p>${msg}</p>`
  );

}
setInterval(() => {

  try {

    mostrarPlanoEnem();

    conselhoEnemMentor();

  }

  catch(e) {}

}, 3000);
// ======================================
// 🚀 V14C
// DIAGNÓSTICO DE MATÉRIAS
// ======================================

if (!state.diagnosticoMaterias) {

  state.diagnosticoMaterias = {

    portugues: 3,
    matematica: 3,
    biologia: 3,
    quimica: 3,
    fisica: 3,
    redacao: 3

  };

}
function mostrarDiagnosticoMaterias() {

  let html = `

  <h3>📚 Diagnóstico Escolar</h3>

  <p>
  Avalie seu nível de 1 a 5
  </p>

  `;

  const materias = [

    "portugues",
    "matematica",
    "biologia",
    "quimica",
    "fisica",
    "redacao"

  ];

  materias.forEach(m => {

    html += `

    <p>

    ${m}

    <input
      type="range"
      min="1"
      max="5"
      value="${state.diagnosticoMaterias[m]}"
      onchange="atualizarMateria('${m}', this.value)">

    ${state.diagnosticoMaterias[m]}

    </p>

    `;

  });

  atualizarPainelSeguro(
    "painelDiagnosticoMaterias",
    html
  );

}
function atualizarMateria(
  materia,
  valor
) {

  state.diagnosticoMaterias[
    materia
  ] = Number(valor);

  salvar();

}
function descobrirPontoFraco() {

  const dados =
    state.diagnosticoMaterias;

  let menor = 999;
  let materia = "";

  for (let nome in dados) {

    if (dados[nome] < menor) {

      menor = dados[nome];
      materia = nome;

    }

  }

  return materia;

}
function conselhoDiagnostico() {

  const pontoFraco =
    descobrirPontoFraco();

  let html = `

  <h3>🎯 Ponto de Atenção</h3>

  <p>

  Sua matéria mais fraca atualmente é:

  ${pontoFraco}

  </p>

  `;

  atualizarPainelSeguro(
    "painelPontoFraco",
    html
  );

}
setInterval(() => {

  try {

    mostrarDiagnosticoMaterias();

    conselhoDiagnostico();

  }

  catch(e) {}

}, 3000);
// ======================================
// 🚀 V14D
// PLANO SEMANAL INTELIGENTE
// ======================================

function gerarPlanoSemanalEstudos() {

  const pontoFraco =
    descobrirPontoFraco();

  let plano = [];

  switch (pontoFraco) {

    case "matematica":

      plano = [
        "Resolver 20 exercícios",
        "Revisar teoria",
        "Assistir 1 aula"
      ];

      break;

    case "portugues":

      plano = [
        "Interpretar textos",
        "Revisar gramática",
        "Fazer exercícios"
      ];

      break;

    case "biologia":

      plano = [
        "Revisar células",
        "Revisar ecologia",
        "Resolver exercícios"
      ];

      break;

    case "quimica":

      plano = [
        "Revisar átomos",
        "Revisar tabela periódica",
        "Resolver exercícios"
      ];

      break;

    case "fisica":

      plano = [
        "Revisar conceitos básicos",
        "Fazer exercícios",
        "Assistir aula"
      ];

      break;

    case "redacao":

      plano = [
        "Ler redação nota alta",
        "Escrever texto",
        "Corrigir erros"
      ];

      break;

  }

  return plano;

}
function mostrarPlanoSemanalEstudos() {

  const plano =
    gerarPlanoSemanalEstudos();

  let html = `

  <h3>📅 Plano da Semana</h3>

  `;

  plano.forEach(item => {

    html += `
      <p>✅ ${item}</p>
    `;

  });

  atualizarPainelSeguro(
    "painelPlanoSemanal",
    html
  );

}
function mentorEstudos() {

  const pontoFraco =
    descobrirPontoFraco();

  let mensagem = "";

  switch (pontoFraco) {

    case "matematica":

      mensagem =
      "📊 Matemática precisa de atenção extra nesta semana.";

      break;

    case "portugues":

      mensagem =
      "📖 Foque mais em interpretação e leitura.";

      break;

    case "biologia":

      mensagem =
      "🧬 Biologia será sua prioridade agora.";

      break;

    case "quimica":

      mensagem =
      "⚗️ Reforce os conceitos básicos de Química.";

      break;

    case "fisica":

      mensagem =
      "⚡ Vamos fortalecer Física passo a passo.";

      break;

    case "redacao":

      mensagem =
      "✍️ A redação pode aumentar bastante sua nota.";

      break;

  }

  atualizarPainelSeguro(
    "painelMentorEstudos",
    `<h3>🦉 Mentor de Estudos</h3><p>${mensagem}</p>`
  );

}
setInterval(() => {

  try {

    mostrarPlanoSemanalEstudos();

    mentorEstudos();

  }

  catch(e) {}

}, 3000);
// ======================================
// 🚀 V15A
// ESTATÍSTICAS DA JORNADA
// ======================================

function obterEstatisticas() {

  return {

    nivel:
      state.nivel || 1,

    xp:
      state.xp || 0,

    metas:
      state.metasSemanais
        ? state.metasSemanais.length
        : 0,

    concluidas:
      state.metasSemanais
        ? state.metasSemanais.filter(
            m => m.feito
          ).length
        : 0

  };

}
function calcularPorcentagemMetas() {

  const stats =
    obterEstatisticas();

  if (
    stats.metas === 0
  ) {

    return 0;

  }

  return Math.round(

    (stats.concluidas /
      stats.metas)

    * 100

  );

}
function mostrarEstatisticas() {

  const stats =
    obterEstatisticas();

  const progresso =
    calcularPorcentagemMetas();

  let html = `

  <h3>📊 Estatísticas</h3>

  <p>
  🏆 Nível:
  ${stats.nivel}
  </p>

  <p>
  ⭐ XP:
  ${stats.xp}
  </p>

  <p>
  🎯 Metas concluídas:
  ${stats.concluidas}/${stats.metas}
  </p>

  <p>
  📈 Progresso:
  ${progresso}%
  </p>

  <div style="
    width:100%;
    background:#333;
    border-radius:10px;
    overflow:hidden;
    height:20px;
  ">

  <div style="
    width:${progresso}%;
    height:100%;
    background:#00ff88;
    transition:0.5s;
  ">
  </div>

  </div>

  `;

  atualizarPainelSeguro(
    "painelEstatisticas",
    html
  );

}
setInterval(() => {

  try {

    mostrarEstatisticas();

  }

  catch(e) {}

}, 3000);
// ======================================
// 🚀 V15B
// SISTEMA DE MEDALHAS
// ======================================

function obterMedalhaAtual() {

  const nivel =
    state.nivel || 1;

  if (nivel >= 20) {

    return "👑 Lendário";

  }

  if (nivel >= 15) {

    return "🥇 Ouro";

  }

  if (nivel >= 10) {

    return "🥈 Prata";

  }

  if (nivel >= 5) {

    return "🥉 Bronze";

  }

  return "🌱 Iniciante";

}
function mostrarMedalha() {

  const medalha =
    obterMedalhaAtual();

  let html = `

  <h3>🏅 Medalha Atual</h3>

  <div style="
    font-size:24px;
    text-align:center;
    padding:15px;
  ">

  ${medalha}

  </div>

  `;

  atualizarPainelSeguro(
    "painelMedalha",
    html
  );

}
function mostrarProximaMedalha() {

  const nivel =
    state.nivel || 1;

  let alvo = 5;

  if (nivel >= 5) alvo = 10;
  if (nivel >= 10) alvo = 15;
  if (nivel >= 15) alvo = 20;

  let html = `

  <h3>🎯 Próxima Medalha</h3>

  <p>

  Faltam

  ${alvo - nivel}

  níveis para evoluir.

  </p>

  `;

  atualizarPainelSeguro(
    "painelProximaMedalha",
    html
  );

}
setInterval(() => {

  try {

    mostrarMedalha();

    mostrarProximaMedalha();

  }

  catch(e) {}

}, 3000);
// ======================================
// 🚀 V15C
// LINHA DO TEMPO DA EVOLUÇÃO
// ======================================

function gerarLinhaDoTempo() {

  const nivel =
    state.nivel || 1;

  const etapas = [

    {
      nome: "🌱 Iniciante",
      nivel: 1
    },

    {
      nome: "🥉 Bronze",
      nivel: 5
    },

    {
      nome: "🥈 Prata",
      nivel: 10
    },

    {
      nome: "🥇 Ouro",
      nivel: 15
    },

    {
      nome: "👑 Lendário",
      nivel: 20
    }

  ];

  return etapas.map(e => {

    return {

      ...e,

      concluido:
        nivel >= e.nivel

    };

  });

}
function mostrarLinhaDoTempo() {

  const etapas =
    gerarLinhaDoTempo();

  let html = `

  <h3>📈 Linha da Evolução</h3>

  `;

  etapas.forEach(etapa => {

    html += `

    <div style="
      padding:10px;
      margin:8px 0;
      border-radius:8px;
      background:
      ${etapa.concluido
        ? "#1d5f3a"
        : "#2a2a2a"};
    ">

    ${etapa.nome}

    </div>

    `;

  });

  atualizarPainelSeguro(
    "painelLinhaTempo",
    html
  );

}
setInterval(() => {

  try {

    mostrarLinhaDoTempo();

  }

  catch(e) {}

}, 3000);
// ======================================
// 🚀 V16A
// MORAR SOZINHO
// ======================================

if (!state.moradia) {

  state.moradia = {

    aluguel: 800,

    agua: 80,

    luz: 120,

    internet: 100,

    mercado: 500

  };

}
function calcularCustoMoradia() {

  const m =
    state.moradia;

  return (

    m.aluguel +

    m.agua +

    m.luz +

    m.internet +

    m.mercado

  );

}
function mostrarMoradia() {

  const custo =
    calcularCustoMoradia();

  let html = `

  <h3>🏠 Simulação Morar Sozinho</h3>

  <p>🏡 Aluguel:
  R$ ${state.moradia.aluguel}</p>

  <p>💧 Água:
  R$ ${state.moradia.agua}</p>

  <p>⚡ Luz:
  R$ ${state.moradia.luz}</p>

  <p>🌐 Internet:
  R$ ${state.moradia.internet}</p>

  <p>🛒 Mercado:
  R$ ${state.moradia.mercado}</p>

  <hr>

  <p>

  Custo Total:

  R$ ${custo}

  </p>

  `;

  atualizarPainelSeguro(
    "painelMoradia",
    html
  );

}
function diagnosticoMoradia() {

  const custo =
    calcularCustoMoradia();

  const renda =
    state.diagnostico?.valor || 0;

  let msg = "";

  if (renda >= custo) {

    msg =
    "✅ Sua renda atual cobre os custos simulados.";

  }

  else if (renda >= custo * 0.7) {

    msg =
    "⚠️ Você está perto do valor necessário.";

  }

  else {

    msg =
    "🚨 Ainda falta aumentar sua renda antes da mudança.";

  }

  atualizarPainelSeguro(

    "painelDiagnosticoMoradia",

    `

    <h3>🦉 Diagnóstico</h3>

    <p>${msg}</p>

    `

  );

}
setInterval(() => {

  try {

    mostrarMoradia();

    diagnosticoMoradia();

  }

  catch(e) {}

}, 3000);
// ======================================
// 🚀 V16B
// CHECKLIST DE MUDANÇA
// ======================================

if (!state.itensMudanca) {

  state.itensMudanca = [

    {
      nome: "🛏️ Colchão",
      comprado: false,
      valor: 500
    },

    {
      nome: "🧊 Geladeira",
      comprado: false,
      valor: 2000
    },

    {
      nome: "🔥 Fogão",
      comprado: false,
      valor: 700
    },

    {
      nome: "🧺 Máquina de Lavar",
      comprado: false,
      valor: 1800
    },

    {
      nome: "🪑 Mesa",
      comprado: false,
      valor: 300
    },

    {
      nome: "🪑 Cadeiras",
      comprado: false,
      valor: 200
    }

  ];

}
function alternarItemMudanca(index) {

  state.itensMudanca[index].comprado =

    !state.itensMudanca[index].comprado;

  salvar();

}
function progressoMudanca() {

  const total =
    state.itensMudanca.length;

  const comprados =
    state.itensMudanca.filter(
      item => item.comprado
    ).length;

  return Math.round(

    (comprados / total)

    * 100

  );

}
function valorRestanteMudanca() {

  let total = 0;

  state.itensMudanca.forEach(item => {

    if (!item.comprado) {

      total += item.valor;

    }

  });

  return total;

}
function mostrarChecklistMudanca() {

  let html = `

  <h3>📦 Checklist da Mudança</h3>

  `;

  state.itensMudanca.forEach(

    (item, index) => {

      html += `

      <div style="
        padding:12px;
        margin-bottom:10px;
        border:1px solid #333;
        border-radius:10px;
      ">

        <p>

          <input
            type="checkbox"

            ${item.comprado
              ? "checked"
              : ""}

            onchange="
              alternarItemMudanca(
                ${index}
              )
            ">

          ${item.nome}

        </p>

        <p>
          Quanto pretende gastar?
        </p>

        <input
          type="number"

          value="${item.valor}"

          onchange="
            atualizarValorItemMudanca(
              ${index},
              this.value
            )
          "
        >

      </div>

      `;

    }

  );

  atualizarPainelSeguro(

    "painelChecklistMudanca",

    html

  );

}

function mostrarProgressoMudanca() {

  const progresso =
    progressoMudanca();

  const restante =
    valorRestanteMudanca();

  let html = `

  <h3>🏠 Preparação da Mudança</h3>

  <p>

  Progresso:

  ${progresso}%

  </p>

  <p>

  Valor restante:

  R$ ${restante}

  </p>

  <div style="
    width:100%;
    background:#333;
    border-radius:10px;
    overflow:hidden;
    height:20px;
  ">

  <div style="
    width:${progresso}%;
    height:100%;
    background:#00ff88;
  ">
  </div>

  </div>

  `;

  atualizarPainelSeguro(

    "painelProgressoMudanca",

    html

  );

}
setInterval(() => {

  try {

    mostrarChecklistMudanca();

    mostrarProgressoMudanca();

  }

  catch(e) {}

}, 3000);
// ======================================
// 🚀 V16C
// RESERVA DE EMERGÊNCIA
// ======================================

if (!state.reservaEmergencia) {

  state.reservaEmergencia = {

    atual: 0

  };

}
function calcularReservaIdeal() {

  const custo =
    calcularCustoMoradia();

  return custo * 3;

}
function progressoReserva() {

  const ideal =
    calcularReservaIdeal();

  const atual =
    state.reservaEmergencia.atual;

  return Math.min(

    100,

    Math.round(

      (atual / ideal)

      * 100

    )

  );

}
function atualizarReserva(valor) {

  state.reservaEmergencia.atual =

    Number(valor);

  salvar();

}
function mostrarReservaEmergencia() {

  const ideal =
    calcularReservaIdeal();

  const atual =
    state.reservaEmergencia.atual;

  const progresso =
    progressoReserva();

  let html = `

  <h3>🛡️ Reserva de Emergência</h3>

  <p>

  Valor Atual:

  R$ ${atual}

  </p>

  <p>

  Meta Ideal:

  R$ ${ideal}

  </p>

  <input

    type="number"

    value="${atual}"

    onchange="
      atualizarReserva(
        this.value
      )
    "

  >

  <p>

  ${progresso}% concluído

  </p>

  <div style="
    width:100%;
    background:#333;
    border-radius:10px;
    overflow:hidden;
    height:20px;
  ">

  <div style="
    width:${progresso}%;
    height:100%;
    background:#00ff88;
  ">
  </div>

  </div>

  `;

  atualizarPainelSeguro(

    "painelReserva",

    html

  );

}
function mentorReserva() {

  const progresso =
    progressoReserva();

  let msg = "";

  if (progresso >= 100) {

    msg =
    "🏆 Excelente! Sua reserva já cobre 3 meses.";

  }

  else if (progresso >= 70) {

    msg =
    "✅ Você está perto da meta ideal.";

  }

  else if (progresso >= 40) {

    msg =
    "⚠️ Continue acumulando sua reserva.";

  }

  else {

    msg =
    "🚨 Priorize sua reserva antes da mudança.";

  }

  atualizarPainelSeguro(

    "painelMentorReserva",

    `

    <h3>🦉 Mentor Financeiro</h3>

    <p>${msg}</p>

    `

  );

}
setInterval(() => {

  try {

    mostrarReservaEmergencia();

    mentorReserva();

  }

  catch(e) {}

}, 3000);
// ======================================
// 🚀 V16D
// SIMULADOR REAL
// ======================================

if (!state.moradiaPersonalizada) {

  state.moradiaPersonalizada = {

    aluguel: 800,

    agua: 80,

    luz: 120,

    internet: 100,

    mercado: 500,

    celular: 50,

    transporte: 200

  };

}
function atualizarMoradia(
  campo,
  valor
) {

  state
    .moradiaPersonalizada[
      campo
    ] = Number(valor);

  salvar();

}
function custoMoradiaReal() {

  const m =
    state.moradiaPersonalizada;

  return (

    m.aluguel +

    m.agua +

    m.luz +

    m.internet +

    m.mercado +

    m.celular +

    m.transporte

  );

}
function mostrarSimuladorMoradia() {

  const m =
    state.moradiaPersonalizada;

  let html = `

  <h3>🏠 Simulador Real</h3>

  <p>Aluguel</p>
  <input type="number"
  value="${m.aluguel}"
  onchange="atualizarMoradia('aluguel',this.value)">

  <p>Água</p>
  <input type="number"
  value="${m.agua}"
  onchange="atualizarMoradia('agua',this.value)">

  <p>Luz</p>
  <input type="number"
  value="${m.luz}"
  onchange="atualizarMoradia('luz',this.value)">

  <p>Internet</p>
  <input type="number"
  value="${m.internet}"
  onchange="atualizarMoradia('internet',this.value)">

  <p>Mercado</p>
  <input type="number"
  value="${m.mercado}"
  onchange="atualizarMoradia('mercado',this.value)">

  <p>Celular</p>
  <input type="number"
  value="${m.celular}"
  onchange="atualizarMoradia('celular',this.value)">

  <p>Transporte</p>
  <input type="number"
  value="${m.transporte}"
  onchange="atualizarMoradia('transporte',this.value)">

  `;

  atualizarPainelSeguro(
    "painelSimuladorMoradia",
    html
  );

}
function mostrarResultadoMoradiaReal() {

  const custo =
    custoMoradiaReal();

  let html = `

  <h3>📊 Resultado da Simulação</h3>

  <p>

  Custo Mensal:

  R$ ${custo}

  </p>

  <p>

  Reserva Ideal (3 meses):

  R$ ${custo * 3}

  </p>

  `;

  atualizarPainelSeguro(
    "painelResultadoMoradia",
    html
  );

}
function diagnosticoMoradiaReal() {

  const custo =
    custoMoradiaReal();

  let msg = "";

  if (custo <= 1200) {

    msg =
    "✅ Mudança financeiramente leve.";

  }

  else if (custo <= 2000) {

    msg =
    "⚠️ Planejamento recomendado.";

  }

  else {

    msg =
    "🚨 Custo elevado. Monte reserva maior.";

  }

  atualizarPainelSeguro(

    "painelDiagnosticoReal",

    `

    <h3>🦉 Análise do Mentor</h3>

    <p>${msg}</p>

    `

  );

// setInterval(() => {
//
//   try {
//
//     mostrarSimuladorMoradia();
//
//     mostrarResultadoMoradiaReal();
//
//     diagnosticoMoradiaReal();
//
//   }
//
//   catch(e) {}
//
// }, 3000);
  
// ======================================
// 🚀 V17A
// META FINANCEIRA
// ======================================
}

if (!state.metaFinanceira) {

  state.metaFinanceira = {

    valorObjetivo: 10000,

    valorAtual: 0,

    aporteMensal: 200

  };

}
function atualizarMetaFinanceira(
  campo,
  valor
) 
{

  state.metaFinanceira[campo] =
    Number(valor);

  salvar();

}
function valorFaltanteMeta() {

  const meta =
    state.metaFinanceira;

  return Math.max(

    0,

    meta.valorObjetivo -

    meta.valorAtual

  );

}
function mesesParaMeta() {

  const meta =
    state.metaFinanceira;

  const faltante =
    valorFaltanteMeta();

  if (
    meta.aporteMensal <= 0
  ) {

    return "Indefinido";

  }

  return Math.ceil(

    faltante /

    meta.aporteMensal

  );

}
function progressoMetaFinanceira() {

  const meta =
    state.metaFinanceira;

  return Math.min(

    100,

    Math.round(

      (meta.valorAtual /

      meta.valorObjetivo)

      * 100

    )

  );

}
function mostrarMetaFinanceira() {

  const meta =
    state.metaFinanceira;

  const faltante =
    valorFaltanteMeta();

  const meses =
    mesesParaMeta();

  const progresso =
    progressoMetaFinanceira();

  let html = `

  <h3>💰 Planejamento Financeiro</h3>

  <p>Meta Final</p>

  <input
    type="number"
    value="${meta.valorObjetivo}"
    onchange="
      atualizarMetaFinanceira(
        'valorObjetivo',
        this.value
      )
    ">

  <p>Valor Atual</p>

  <input
    type="number"
    value="${meta.valorAtual}"
    onchange="
      atualizarMetaFinanceira(
        'valorAtual',
        this.value
      )
    ">

  <p>Aporte Mensal</p>

  <input
    type="number"
    value="${meta.aporteMensal}"
    onchange="
      atualizarMetaFinanceira(
        'aporteMensal',
        this.value
      )
    ">

  <hr>

  <p>
  🎯 Falta:
  R$ ${faltante}
  </p>

  <p>
  📅 Meses:
  ${meses}
  </p>

  <p>
  📈 Progresso:
  ${progresso}%
  </p>

  <div style="
    width:100%;
    background:#333;
    border-radius:10px;
    overflow:hidden;
    height:20px;
  ">

  <div style="
    width:${progresso}%;
    height:100%;
    background:#00ff88;
  ">
  </div>

  </div>

  `;

  atualizarPainelSeguro(
    "painelMetaFinanceira",
    html
  );

}
function mentorMetaFinanceira() {

  const meses =
    mesesParaMeta();

  let msg = "";

  if (meses === "Indefinido") {

    msg =
    "🚨 Defina um aporte mensal.";

  }

  else if (meses <= 6) {

    msg =
    "🔥 Meta muito próxima.";

  }

  else if (meses <= 12) {

    msg =
    "✅ Excelente ritmo.";

  }

  else if (meses <= 24) {

    msg =
    "📈 Continue consistente.";

  }

  else {

    msg =
    "⚠️ Considere aumentar os aportes.";

  }

  atualizarPainelSeguro(

    "painelMentorFinanceiro",

    `

    <h3>🦉 Mentor Financeiro</h3>

    <p>${msg}</p>

    `

  );

}
setInterval(() => {

  try {

    mostrarMetaFinanceira();

    mentorMetaFinanceira();

  }

  catch(e) {}

}, 3000);
// ======================================
// 🚀 V17B
// PRAZO DA META
// ======================================

if (!state.planoMeta) {

  state.planoMeta = {

    valorObjetivo: 10000,

    valorAtual: 0,

    mesesDesejados: 12

  };

}
function atualizarPlanoMeta(
  campo,
  valor
) {

  state.planoMeta[campo] =
    Number(valor);

  salvar();

}
function aporteNecessarioMeta() {

  const meta =
    state.planoMeta;

  const faltante =

    meta.valorObjetivo -

    meta.valorAtual;

  if (
    meta.mesesDesejados <= 0
  ) {

    return 0;

  }

  return Math.ceil(

    faltante /

    meta.mesesDesejados

  );

}
function diagnosticoMeta() {

  const aporte =
    aporteNecessarioMeta();

  if (aporte <= 200) {
    return "✅ Meta muito viável";
  }

  if (aporte <= 500) {
    return "📈 Meta viável";
  }

  if (aporte <= 1000) {
    return "⚠️ Exigirá disciplina";
  }

  return "🚨 Meta agressiva";

}
function mostrarPlanejamentoMeta() {

  const meta =
    state.planoMeta;

  const aporte =
    aporteNecessarioMeta();

  const faltante =

    meta.valorObjetivo -

    meta.valorAtual;

  let html = `

  <h3>🎯 Planejamento Automático</h3>

  <p>Objetivo</p>

  <input
    type="number"
    value="${meta.valorObjetivo}"
    onchange="
      atualizarPlanoMeta(
        'valorObjetivo',
        this.value
      )
    ">

  <p>Valor Atual</p>

  <input
    type="number"
    value="${meta.valorAtual}"
    onchange="
      atualizarPlanoMeta(
        'valorAtual',
        this.value
      )
    ">

  <p>Prazo (meses)</p>

  <input
    type="number"
    value="${meta.mesesDesejados}"
    onchange="
      atualizarPlanoMeta(
        'mesesDesejados',
        this.value
      )
    ">

  <hr>

  <p>
  💰 Faltam:
  R$ ${faltante}
  </p>

  <p>
  📅 Prazo:
  ${meta.mesesDesejados} meses
  </p>

  <p>
  💵 Guardar por mês:
  R$ ${aporte}
  </p>

  <p>
  ${diagnosticoMeta()}
  </p>

  `;

  atualizarPainelSeguro(
    "painelPlanejamentoMeta",
    html
  );

}
function mentorMetaPrazo() {

  const aporte =
    aporteNecessarioMeta();

  let msg = "";

  if (aporte <= 200) {

    msg =
    "🦉 Sua meta está confortável.";

  }

  else if (aporte <= 500) {

    msg =
    "🦉 Boa meta. Mantenha consistência.";

  }

  else if (aporte <= 1000) {

    msg =
    "🦉 Você precisará de disciplina mensal.";

  }

  else {

    msg =
    "🦉 Talvez aumentar o prazo seja interessante.";

  }

  atualizarPainelSeguro(

    "painelMentorMeta",

    `

    <h3>🦉 Mentor de Metas</h3>

    <p>${msg}</p>

    `

  );

}
/*
setInterval(() => {

  try {

    mostrarPlanejamentoMeta();

    mentorMetaPrazo();

  }

  catch(e) {}

}, 3000);
*/
// ======================================
// 🚀 V18A
// DASHBOARD PRINCIPAL
// ======================================

function gerarResumoDashboard() {

  const nivel =
    state.nivel || 1;

  const xp =
    state.xp || 0;

  const medalha =
    obterMedalhaAtual();

  const metaPrincipal =

    state.objetivo ||

    "Não definida";

  return {

    nivel,

    xp,

    medalha,

    metaPrincipal

  };

}
function mostrarDashboardPrincipal() {

  const dados =
    gerarResumoDashboard();

  let html = `

  <h2>📊 Dashboard</h2>

  <p>
  🏆 Nível:
  ${dados.nivel}
  </p>

  <p>
  ⭐ XP:
  ${dados.xp}
  </p>

  <p>
  🏅 Medalha:
  ${dados.medalha}
  </p>

  <p>
  🎯 Meta:
  ${dados.metaPrincipal}
  </p>

  `;

  atualizarPainelSeguro(

    "painelDashboard",

    html

  );

}
function dashboardFinanceiro() {

  if (
    !state.metaFinanceira
  ) {

    return;
  }

  const meta =
    state.metaFinanceira;

  const progresso =
    progressoMetaFinanceira();

  let html = `

  <h3>💰 Financeiro</h3>

  <p>

  Atual:

  R$ ${meta.valorAtual}

  </p>

  <p>

  Objetivo:

  R$ ${meta.valorObjetivo}

  </p>

  <p>

  Progresso:

  ${progresso}%

  </p>

  `;

  atualizarPainelSeguro(

    "painelDashboardFinanceiro",

    html

  );

}
function dashboardEstudos() {

  if (
    !state.diagnosticoMaterias
  ) {

    return;
  }

  const pontoFraco =

    descobrirPontoFraco();

  atualizarPainelSeguro(

    "painelDashboardEstudos",

    `

    <h3>📚 Estudos</h3>

    <p>

    Prioridade:

    ${pontoFraco}

    </p>

    `

  );

}
function dashboardMudanca() {

  if (
    !state.itensMudanca
  ) {

    return;
  }

  const progresso =

    progressoMudanca();

  atualizarPainelSeguro(

    "painelDashboardMudanca",

    `

    <h3>🏠 Mudança</h3>

    <p>

    Preparação:

    ${progresso}%

    </p>

    `

  );

}
setInterval(() => {

  try {

    mostrarDashboardPrincipal();

    dashboardFinanceiro();

    dashboardEstudos();

    dashboardMudanca();

  }

  catch(e) {}

}, 3000);
// ======================================
// 🚀 V18B
// COMPONENTE DE BARRA
// ======================================

function criarBarra(
  valor,
  maximo
) {

  const porcentagem =

    Math.min(
      100,

      Math.round(
        (valor / maximo) * 100
      )
    );

  return `

  <div style="
    width:100%;
    background:#333;
    border-radius:12px;
    overflow:hidden;
    height:18px;
  ">

    <div style="
      width:${porcentagem}%;
      height:100%;
      background:#00ff88;
      transition:0.5s;
    "></div>

  </div>

  <p>
  ${porcentagem}%
  </p>

  `;

}
function dashboardNivelVisual() {

  const nivel =
    state.nivel || 1;

  const xp =
    state.xp || 0;

  let html = `

  <h3>🏆 Evolução</h3>

  <p>

  Nível ${nivel}

  </p>

  ${criarBarra(
    xp % 100,
    100
  )}

  <p>

  XP Total:
  ${xp}

  </p>

  `;

  atualizarPainelSeguro(
    "painelNivelVisual",
    html
  );

}
function dashboardFinanceiroVisual() {

  if (
    !state.metaFinanceira
  ) {

    return;
  }

  const meta =
    state.metaFinanceira;

  const progresso =

    progressoMetaFinanceira();

  let html = `

  <h3>💰 Financeiro</h3>

  ${criarBarra(
    progresso,
    100
  )}

  <p>

  Atual:
  R$ ${meta.valorAtual}

  </p>

  <p>

  Meta:
  R$ ${meta.valorObjetivo}

  </p>

  `;

  atualizarPainelSeguro(

    "painelFinanceiroVisual",

    html

  );

}
function dashboardMudancaVisual() {

  if (
    !state.itensMudanca
  ) {

    return;
  }

  const progresso =

    progressoMudanca();

  let html = `

  <h3>🏠 Mudança</h3>

  ${criarBarra(
    progresso,
    100
  )}

  <p>

  Preparação:
  ${progresso}%

  </p>

  `;

  atualizarPainelSeguro(

    "painelMudancaVisual",

    html

  );

}
function dashboardEstudosVisual() {

  if (
    !state.diagnosticoMaterias
  ) {

    return;
  }

  const pontoFraco =

    descobrirPontoFraco();

  atualizarPainelSeguro(

    "painelEstudosVisual",

    `

    <h3>📚 Estudos</h3>

    <p>

    Prioridade atual:

    ${pontoFraco}

    </p>

    `

  );

}
setInterval(() => {

  try {

    dashboardNivelVisual();

    dashboardFinanceiroVisual();

    dashboardMudancaVisual();

    dashboardEstudosVisual();

  }

  catch(e) {}

}, 3000);
// ======================================
// 🚀 V19A
// HÁBITOS DIÁRIOS
// ======================================

if (!state.habitos) {

  state.habitos = [

    {
      nome: "📚 Estudar",
      feito: false
    },

    {
      nome: "💰 Economizar",
      feito: false
    },

    {
      nome: "🏃 Exercício",
      feito: false
    }

  ];

}
function alternarHabito(index) {

  state.habitos[index].feito =

    !state.habitos[index].feito;

  salvar();

}
function progressoHabitos() {

  const total =
    state.habitos.length;

  const feitos =
    state.habitos.filter(
      h => h.feito
    ).length;

  return Math.round(

    (feitos / total)

    * 100

  );

}
function mostrarHabitos() {

  let html = `

  <h3>🔥 Hábitos Diários</h3>

  `;

  state.habitos.forEach(

    (habito, index) => {

      html += `

      <p>

      <input
        type="checkbox"

        ${habito.feito
          ? "checked"
          : ""}

        onchange="
          alternarHabito(
            ${index}
          )
        ">

      ${habito.nome}

      </p>

      `;

    }

  );

  atualizarPainelSeguro(

    "painelHabitos",

    html

  );

}
function mostrarProgressoHabitos() {

  const progresso =

    progressoHabitos();

  let html = `

  <h3>📈 Consistência</h3>

  <p>

  ${progresso}% dos hábitos concluídos

  </p>

  <div style="
    width:100%;
    background:#333;
    border-radius:10px;
    overflow:hidden;
    height:20px;
  ">

  <div style="
    width:${progresso}%;
    height:100%;
    background:#00ff88;
  ">
  </div>

  </div>

  `;

  atualizarPainelSeguro(

    "painelHabitosProgresso",

    html

  );

}
function mentorHabitos() {

  const progresso =

    progressoHabitos();

  let msg = "";

  if (progresso === 100) {

    msg =
    "🏆 Excelente disciplina hoje.";

  }

  else if (progresso >= 70) {

    msg =
    "🔥 Continue assim.";

  }

  else if (progresso >= 40) {

    msg =
    "📈 Você está evoluindo.";

  }

  else {

    msg =
    "⚠️ Tente concluir mais hábitos hoje.";

  }

  atualizarPainelSeguro(

    "painelMentorHabitos",

    `

    <h3>🦉 Mentor</h3>

    <p>${msg}</p>

    `

  );

}
setInterval(() => {

  try {

    mostrarHabitos();

    mostrarProgressoHabitos();

    mentorHabitos();

  }

  catch(e) {}

}, 3000);
// ======================================
// 🚀 V19B
// STREAK DE HÁBITOS
// ======================================

if (!state.streak) {

  state.streak = {

    atual: 0,

    recorde: 0,

    ultimaData: ""

  };

}
function obterDataHoje() {

  return new Date()

    .toISOString()

    .split("T")[0];

}
function atualizarStreak() {

  const hoje =
    obterDataHoje();

  const progresso =
    progressoHabitos();

  if (progresso < 100) {

    return;

  }

  if (
    state.streak.ultimaData ===
    hoje
  ) {

    return;

  }

  state.streak.atual++;

  state.streak.ultimaData =
    hoje;

  if (
    state.streak.atual >
    state.streak.recorde
  ) {

    state.streak.recorde =
      state.streak.atual;

  }

  salvar();

}
function mostrarStreak() {

  let html = `

  <h3>🔥 Sequência</h3>

  <p>

  Atual:

  ${state.streak.atual} dias

  </p>

  <p>

  Recorde:

  ${state.streak.recorde} dias

  </p>

  `;

  atualizarPainelSeguro(

    "painelStreak",

    html

  );

}
function medalhaConsistencia() {

  const dias =
    state.streak.atual;

  let medalha =

    "🌱 Iniciante";

  if (dias >= 7) {

    medalha =
    "🥉 Bronze";

  }

  if (dias >= 30) {

    medalha =
    "🥈 Prata";

  }

  if (dias >= 100) {

    medalha =
    "🥇 Ouro";

  }

  if (dias >= 365) {

    medalha =
    "👑 Lendário";

  }

  atualizarPainelSeguro(

    "painelMedalhaHabitos",

    `

    <h3>🏅 Consistência</h3>

    <p>${medalha}</p>

    `

  );

}
function mentorStreak() {

  const dias =
    state.streak.atual;

  let msg = "";

  if (dias >= 100) {

    msg =
    "🏆 Disciplina extraordinária.";

  }

  else if (dias >= 30) {

    msg =
    "🔥 Excelente sequência.";

  }

  else if (dias >= 7) {

    msg =
    "📈 Você está criando um hábito.";

  }

  else {

    msg =
    "🌱 Toda grande jornada começa com um dia.";

  }

  atualizarPainelSeguro(

    "painelMentorStreak",

    `

    <h3>🦉 Mentor</h3>

    <p>${msg}</p>

    `

  );

}
setInterval(() => {

  try {

    atualizarStreak();

    mostrarStreak();

    medalhaConsistencia();

    mentorStreak();

  }

  catch(e) {}

}, 5000);
// ======================================
// 🚀 V20A
// CENTRAL DE ATUALIZAÇÃO
// ======================================

function atualizarSistemaCompleto() {

  try {

    // DASHBOARD

    if (
      typeof mostrarDashboardPrincipal ===
      "function"
    ) {

      mostrarDashboardPrincipal();

    }

    if (
      typeof dashboardFinanceiro ===
      "function"
    ) {

      dashboardFinanceiro();

    }

    if (
      typeof dashboardEstudos ===
      "function"
    ) {

      dashboardEstudos();

    }

    if (
      typeof dashboardMudanca ===
      "function"
    ) {

      dashboardMudanca();

    }

  }

  catch(e) {

    console.log(e);

  }

}
function atualizarHabitosSistema() {

  try {

    if (
      typeof mostrarHabitos ===
      "function"
    ) {

      mostrarHabitos();

    }

    if (
      typeof mostrarProgressoHabitos ===
      "function"
    ) {

      mostrarProgressoHabitos();

    }

    if (
      typeof mentorHabitos ===
      "function"
    ) {

      mentorHabitos();

    }

    if (
      typeof atualizarStreak ===
      "function"
    ) {

      atualizarStreak();

    }

  }

  catch(e) {

    console.log(e);

  }

}
function atualizarFinanceiroSistema() {

  try {

    if (
      typeof mostrarMetaFinanceira ===
      "function"
    ) {

      mostrarMetaFinanceira();

    }

    if (
      typeof mentorMetaFinanceira ===
      "function"
    ) {

      mentorMetaFinanceira();

    }

  }

  catch(e) {

    console.log(e);

  }

}
function atualizarMoradiaSistema() {

  try {

    if (
      typeof mostrarMoradia ===
      "function"
    ) {

      mostrarMoradia();

    }

    if (
      typeof mostrarChecklistMudanca ===
      "function"
    ) {

      mostrarChecklistMudanca();

    }

    if (
      typeof mostrarReservaEmergencia ===
      "function"
    ) {

      mostrarReservaEmergencia();

    }

  }

  catch(e) {

    console.log(e);

  }

}
let sistemaAtualizacao = null;

function iniciarSistema() {

  if (
    sistemaAtualizacao
  ) {

    clearInterval(
      sistemaAtualizacao
    );

  }

  sistemaAtualizacao =
    setInterval(() => {

      atualizarSistemaCompleto();

      atualizarHabitosSistema();

      atualizarFinanceiroSistema();

      atualizarMoradiaSistema();

    }, 5000);

}
document.addEventListener(

  "DOMContentLoaded",

  () => {

    iniciarSistema();

  }

);
// ======================================
// 🚀 V20B
// CONQUISTAS AVANÇADAS
// ======================================

if (!state.conquistas) {

  state.conquistas = [];

}
function desbloquearConquista(nome) {

  if (
    state.conquistas.includes(nome)
  ) {

    return;
  }

  state.conquistas.push(nome);

  salvar();

}
function verificarConquistas() {

  const nivel =
    state.nivel || 1;

  const streak =
    state.streak?.atual || 0;

  const xp =
    state.xp || 0;

  if (xp >= 100) {

    desbloquearConquista(
      "⭐ Primeiros 100 XP"
    );

  }

  if (nivel >= 5) {

    desbloquearConquista(
      "🥉 Nível 5"
    );

  }

  if (nivel >= 10) {

    desbloquearConquista(
      "🥈 Nível 10"
    );

  }

  if (streak >= 7) {

    desbloquearConquista(
      "🔥 7 Dias de Consistência"
    );

  }

  if (streak >= 30) {

    desbloquearConquista(
      "🏆 30 Dias de Consistência"
    );

  }

}
function mostrarConquistas() {

  let html = `

  <h3>🏅 Conquistas</h3>

  `;

  if (
    state.conquistas.length === 0
  ) {

    html += `

    <p>

    Nenhuma conquista ainda.

    </p>

    `;

  }

  state.conquistas.forEach(

    conquista => {

      html += `

      <p>

      ${conquista}

      </p>

      `;

    }

  );

  atualizarPainelSeguro(

    "painelConquistas",

    html

  );

}
function mentorConquistas() {

  const total =

    state.conquistas.length;

  let msg = "";

  if (total === 0) {

    msg =
    "🌱 Sua jornada está começando.";

  }

  else if (total <= 3) {

    msg =
    "📈 Você já está acumulando conquistas.";

  }

  else if (total <= 6) {

    msg =
    "🔥 Excelente evolução.";

  }

  else {

    msg =
    "🏆 Você está se destacando.";

  }

  atualizarPainelSeguro(

    "painelMentorConquistas",

    `

    <h3>🦉 Mentor</h3>

    <p>${msg}</p>

    `

  );

}
setInterval(() => {

  try {

    verificarConquistas();

    mostrarConquistas();

    mentorConquistas();

  }

  catch(e) {}

}, 5000);
// ======================================
// 🚀 V20C
// METAS INTELIGENTES
// ======================================

if (!state.metasInteligentes) {

  state.metasInteligentes = [];

}
function gerarMetasInteligentes() {

  const sugestoes = [];

  const nivel =
    state.nivel || 1;

  const streak =
    state.streak?.atual || 0;

  const progressoFinanceiro =

    typeof progressoMetaFinanceira ===
    "function"

    ? progressoMetaFinanceira()

    : 0;

  if (nivel < 5) {

    sugestoes.push(
      "🎯 Alcançar nível 5"
    );

  }

  if (streak < 7) {

    sugestoes.push(
      "🔥 Construir streak de 7 dias"
    );

  }

  if (
    progressoFinanceiro < 25
  ) {

    sugestoes.push(
      "💰 Atingir 25% da meta financeira"
    );

  }

  if (
    progressoFinanceiro >= 25 &&
    progressoFinanceiro < 50
  ) {

    sugestoes.push(
      "📈 Atingir 50% da meta financeira"
    );

  }

  return sugestoes;

}
function atualizarMetasInteligentes() {

  state.metasInteligentes =

    gerarMetasInteligentes();

}
function mostrarMetasInteligentes() {

  let html = `

  <h3>🧠 Próximas Metas</h3>

  `;

  state.metasInteligentes.forEach(

    meta => {

      html += `

      <p>

      ${meta}

      </p>

      `;

    }

  );

  if (
    state.metasInteligentes.length === 0
  ) {

    html += `

    <p>

    🏆 Todas as metas atuais foram cumpridas.

    </p>

    `;

  }

  atualizarPainelSeguro(

    "painelMetasInteligentes",

    html

  );

}
function mentorMetasInteligentes() {

  const quantidade =

    state.metasInteligentes.length;

  let msg = "";

  if (quantidade === 0) {

    msg =
    "🏆 Excelente trabalho. Continue avançando.";

  }

  else if (quantidade <= 2) {

    msg =
    "📈 Você está perto das próximas metas.";

  }

  else {

    msg =
    "🚀 Foque em uma meta por vez.";

  }

  atualizarPainelSeguro(

    "painelMentorMetas",

    `

    <h3>🦉 Mentor Estratégico</h3>

    <p>${msg}</p>

    `

  );

}
setInterval(() => {

  try {

    atualizarMetasInteligentes();

    mostrarMetasInteligentes();

    mentorMetasInteligentes();

  }

  catch(e) {}

}, 5000);
// ======================================
// 🚀 V20D
// TELA INICIAL PROFISSIONAL
// ======================================

function gerarResumoInicial() {

  return {

    nome:

      state.nome ||

      "Usuário",

    nivel:

      state.nivel || 1,

    xp:

      state.xp || 0,

    objetivo:

      state.objetivo ||

      "Não definido",

    conquistas:

      state.conquistas
      ? state.conquistas.length
      : 0

  };

}
function obterProximaMeta() {

  if (
    !state.metasInteligentes
  ) {

    return "Definindo metas...";

  }

  return (

    state.metasInteligentes[0] ||

    "🏆 Continue evoluindo"

  );

}
function mostrarTelaInicialProfissional() {

  const dados =

    gerarResumoInicial();

  const proximaMeta =

    obterProximaMeta();

  let html = `

  <div class="dashboard-principal">

    <h2>

    🚀 Jornada para o Futuro

    </h2>

    <p>

    👤 ${dados.nome}

    </p>

    <hr>

    <p>

    🏆 Nível:
    ${dados.nivel}

    </p>

    <p>

    ⭐ XP:
    ${dados.xp}

    </p>

    <p>

    🎯 Objetivo:
    ${dados.objetivo}

    </p>

    <p>

    🏅 Conquistas:
    ${dados.conquistas}

    </p>

    <hr>

    <p>

    📌 Próxima Meta

    </p>

    <p>

    <b>

    ${proximaMeta}

    </b>

    </p>

  </div>

  `;

  atualizarPainelSeguro(

    "painelTelaInicial",

    html

  );

}
setInterval(() => {

  try {

    mostrarTelaInicialProfissional();

  }

  catch(e) {}

}, 5000);

function selecionarSubcategoria(valor) {

  if (!valor) return;

  state.subcategoria = valor;

  document.getElementById("subcategoriaEscolhida").innerText =
    "Selecionado: " + valor;

  salvar?.();

}
console.log("JS CARREGOU ATÉ O FINAL");
function atualizarValorItemMudanca(
  index,
  valor
) {

  state.itensMudanca[index].valor =
    Number(valor);

  salvar();

}