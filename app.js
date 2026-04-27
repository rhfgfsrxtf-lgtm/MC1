const numeroWhats = "5582991279950";

const kits = [
  {
    nome: "Kit Charme | Com Mesa",
    preco: "R$ 100,00",
    capa: "img/kit-charme.png",
    descricao: "Composição com mesa inclusa, trazendo elegância ao cenário.",
    itens: [
      "Painel personalizado",
      "Mesa",
      "Decoração ampliada"
    ],
    extras: [
      "Charme + Arco Frontal — R$ 150,00",
      "Charme + Escadinha + Arco Frontal — R$ 170,00"
    ]
  },
  {
    nome: "Kit Básico",
    preco: "R$ 80,00",
    capa: "img/kit-basico.png",
    descricao: "Ideal para festas simples.",
    itens: ["Painel", "Decoração básica"],
    extras: []
  },
  {
    nome: "Kit Premium",
    preco: "R$ 170,00",
    capa: "img/kit-premium.png",
    descricao: "Versão completa e mais luxuosa.",
    itens: ["Painel", "Mesa", "Arco", "Escadinha"],
    extras: []
  }
];

const lista = document.getElementById("lista");

/* RENDER */
kits.forEach((kit, i) => {
  lista.innerHTML += `
    <div class="card">
      <img src="${kit.capa}">
      <h2>${kit.nome}</h2>
      <p class="preco">${kit.preco}</p>
      <p>${kit.descricao}</p>

      <button onclick="abrirModal(${i})">Montar Pedido</button>
    </div>
  `;
});

/* MODAL */
function abrirModal(i){
  const kit = kits[i];

  document.getElementById("conteudoModal").innerHTML = `
    <h2>${kit.nome}</h2>

    <input id="nome" placeholder="Seu nome">
    <input type="date" id="data">
    <input type="time" id="hora">
    <input id="local" placeholder="Endereço">
    <input id="tema" placeholder="Tema da festa">
    <input type="number" id="qtd" placeholder="Qtd convidados">

    ${kit.extras.length ? `
      <select id="extra">
        <option value="Padrão">${kit.preco}</option>
        ${kit.extras.map(e => `<option>${e}</option>`).join("")}
      </select>
    ` : ""}

    <h3>Itens</h3>
    ${kit.itens.map(item => `
      <label><input type="checkbox" value="${item}"> ${item}</label><br>
    `).join("")}

    <button onclick="enviarPedido('${kit.nome}')">
      💬 Finalizar no WhatsApp
    </button>
  `;

  document.getElementById("modal").style.display = "block";
}

/* FECHAR */
function fecharModal(){
  document.getElementById("modal").style.display = "none";
}

/* ENVIAR WHATS */
function enviarPedido(nomeKit){

  const nome = document.getElementById("nome").value;
  const data = document.getElementById("data").value;
  const hora = document.getElementById("hora").value;
  const local = document.getElementById("local").value;
  const tema = document.getElementById("tema").value;
  const qtd = document.getElementById("qtd").value;

  const extra = document.getElementById("extra")
    ? document.getElementById("extra").value
    : "Padrão";

  const itens = [...document.querySelectorAll("input[type=checkbox]:checked")]
    .map(i => "- " + i.value)
    .join("\n");

  const msg = `📦 *NOVO PEDIDO*

👤 Cliente: ${nome}

🎉 Kit: ${nomeKit}
📦 Versão: ${extra}

📅 Data: ${data}
⏰ Hora: ${hora}
📍 Local: ${local}

🎨 Tema: ${tema}
👥 Convidados: ${qtd}

📋 Itens:
${itens}

Quero fechar esse pedido!`;

  const url = `https://wa.me/${numeroWhats}?text=${encodeURIComponent(msg)}`;

  window.open(url, "_blank");
}