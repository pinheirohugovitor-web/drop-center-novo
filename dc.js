// ===== CONFIGURAÇÃO =====
const WHATSAPP = "5513982019807"; // DDI + DDD + número
// Cole aqui o endereço da sua função (Supabase > Edge Functions > pedido)
const API_PEDIDO = "https://vjphlbryiqvlmkpvremp.supabase.co/functions/v1/pedido";

// Promoção relâmpago: dura PROMO_DURACAO_HORAS a partir de PROMO_INICIO (horário de Brasília).
// A contagem NÃO reinicia ao atualizar a página. Para uma nova promoção REAL, troque PROMO_INICIO.
const PROMO_DURACAO_HORAS = 2;
const PROMO_INICIO = "2026-12-09T21:14:01-03:00";
const PROMO_FIM = new Date(new Date(PROMO_INICIO).getTime() + PROMO_DURACAO_HORAS * 36e5).toISOString();

const produtos = [
  {
    id: 1,
    nome: "Aquecedor + Ar Condicionado 2 em 1 de Parede",
    specs: "220V • 2000W • Instalação na parede",
    de: 1899.99,
    por: 899.99,
    fotos: [
      { src: "produto-aquecedor.png", legenda: "Vista frontal" },
      { src: "produto-ambiente.png", legenda: "No ambiente" },
      { src: "produto-modelo-novo.png", legenda: "Modelo novo" },
      { src: "produto-modelo-antigo.png", legenda: "Modelo antigo" }
    ],
    nota: "Modelo novo ou antigo enviado aleatoriamente.",
    descricao: `
      <span class="tag">OFERTA RELÂMPAGO</span>
      <h2>1 aparelho, 2 estações</h2>
      <p class="lead">Chega de pagar por dois aparelhos. Aquece no frio, refresca no calor e fica na parede, sem ocupar espaço no chão.</p>
      <h3>Por que esse combo vale a sua atenção</h3>
      <ul>
        <li>🔥 <b>2 em 1 de verdade:</b> aquecedor e resfriador no mesmo aparelho, para usar o ano inteiro.</li>
        <li>⚡ <b>2000W de potência, 220V,</b> para quarto e ambientes de uso pessoal.</li>
        <li>🧱 <b>Instalação na parede:</b> libera o chão e some do caminho de pets, crianças e móveis.</li>
        <li>🎛️ <b>Controle simples:</b> liga, escolhe o modo e pronto.</li>
        <li>🐶 <b>Conforto para a casa toda,</b> inclusive pro seu pet.</li>
      </ul>
      <h3>A conta que ninguém faz</h3>
      <p>Comprar um aquecedor e um aparelho de refrigeração separados significa gastar duas vezes, guardar dois equipamentos e ainda perder espaço. Aqui você resolve os dois com um único investimento.</p>
      <h3>Condições da oferta</h3>
      <ul>
        <li>✅ De R$ 1.899,99 por R$ 899,99 durante a campanha</li>
        <li>✅ Atendimento direto para tirar dúvidas antes de comprar</li>
        <li>✅ Você escolhe, a gente entrega</li>
      </ul>`
  },
  {
    id: 2,
    nome: "Fogão Cooktop de Embutir 4 Queimadores a Gás",
    specs: "Visual preto • A gás • 4 queimadores",
    de: 1749.99,
    por: 749.99,
    fotos: [
      { src: "produto-cooktop.png", legenda: "Vista frontal" },
      { src: "produto-cooktop-cozinha.png", legenda: "Na cozinha" },
      { src: "produto-cooktop-bancada.png", legenda: "Embutido na bancada" },
      { src: "produto-cooktop-detalhe.png", legenda: "Detalhe do queimador" }
    ],
    nota: "Imagens ilustrativas.",
    descricao: `
      <span class="tag">🔥 R$ 1.000 DE DESCONTO</span>
      <h2>Fogão cooktop de embutir 4 queimadores</h2>
      <p class="lead">Sua cozinha merece mais do que um fogão velho, manchado e desatualizado.</p>
      <p>Por <b>R$ 749,99</b>, você troca o visual da cozinha inteira, e o que parecia um gasto vira o melhor investimento da casa.</p>
      <h3>👇 Por que esse cooktop está chamando tanta atenção</h3>
      <ul>
        <li>✅ <b>4 queimadores:</b> a panela do arroz, o feijão, a carne e o molho ao mesmo tempo, sem fila de panela.</li>
        <li>✅ <b>Acabamento preto moderno:</b> dá cara de cozinha de revista e valoriza a bancada na hora.</li>
        <li>✅ <b>De embutir:</b> encaixa na bancada e deixa o ambiente limpo, sem aquele "fogão de chão" ocupando espaço.</li>
        <li>✅ <b>Feito para a cozinha doméstica:</b> do dia a dia ao almoço de domingo com a família toda.</li>
      </ul>
      <h3>💰 A conta que fecha sozinha</h3>
      <p><b>R$ 1.000 de desconto.</b> Você paga só R$ 749,99. Cozinha nova pelo preço de um fogão comum, sem precisar reformar nada.</p>
      <h3>⚠️ Atenção</h3>
      <p>Essa condição é por tempo limitado.</p>`
  },
  {
    id: 3,
    nome: "Kit de Ferramentas 115 em 1 com Chaves de Precisão Magnéticas",
    specs: "115 peças • Magnético • Para celulares e eletrônicos",
    por: 69.99,
    fotos: [
      { src: "produto-ferramentas.png", legenda: "Kit completo" },
      { src: "produto-ferramentas-2.png", legenda: "Estojo aberto" },
      { src: "produto-ferramentas-3.png", legenda: "Hastes de extensão" }
    ],
    nota: "Imagens ilustrativas. O estilo do estojo pode variar levemente.",
    descricao: `
      <span class="tag">⚡ PARE DE ADIAR O CONSERTO</span>
      <h2>115 ferramentas. Zero desculpa.</h2>
      <p class="lead">Parafuso pequeno não pode mais ser o motivo de você largar o conserto no meio ou pagar alguém para fazer o que você mesmo resolve em minutos.</p>
      <h3>🔥 Tudo o que você precisa, na sua mão</h3>
      <ul>
        <li>🧰 <b>115 peças num estojo só.</b> Tudo organizado, nada perdido na gaveta.</li>
        <li>🧲 <b>Ponta magnética.</b> O parafuso não cai, não some, não vira dor de cabeça.</li>
        <li>🔩 <b>Pontas de alta dureza</b> para parafusos de vários formatos, inclusive os irregulares que travam qualquer chave comum.</li>
        <li>📱 <b>Celular, tablet, controle, pequenos aparelhos:</b> abriu, resolveu, fechou.</li>
        <li>📏 <b>Hastes de extensão e magnetizador</b> para chegar onde a chave normal não chega.</li>
      </ul>
      <h3>💥 Faça a conta</h3>
      <p>Uma ida à assistência por um parafuso difícil já pesa no bolso. Aqui você leva um kit completo por <b>R$ 69,99</b> e passa a ter a ferramenta certa sempre à mão.</p>
      <h3>📦 Informações</h3>
      <ul>
        <li>Tamanho aproximado da embalagem: 21 x 19 x 3 cm</li>
        <li>O estilo do estojo pode variar levemente em relação às fotos.</li>
        <li>Atendimento direto para tirar dúvidas antes de comprar.</li>
      </ul>
      <p><b>Quem tem o kit resolve. Quem não tem, espera.</b> Clique em comprar agora.</p>`
  },
  {
    id: 4,
    nome: "Ventilador de Teto com Luz e Controle Remoto (Base E27)",
    specs: "Ventilador + luz • Controle remoto • Base E27 giratória",
    por: 99.99,
    fotos: [
      { src: "produto-ventilador.png", legenda: "No ambiente" },
      { src: "produto-ventilador-2.png", legenda: "Vista frontal" },
      { src: "produto-ventilador-3.png", legenda: "Com controle remoto" }
    ],
    nota: "Imagens ilustrativas. Confira se o seu soquete é E27.",
    descricao: `
      <span class="tag">⚡ SEU TETO ESTÁ DESPERDIÇADO</span>
      <h2>Ventilador, luz e controle remoto. No soquete que você já tem.</h2>
      <p class="lead">Chega de calor parado no quarto e de levantar da cama para mexer em tudo. Instale em segundos e tenha ar circulando e luz acesa com um clique.</p>
      <h3>🔥 Por que você vai querer um agora</h3>
      <ul>
        <li>🌀 <b>3 em 1:</b> ventilador, luminária e controle remoto no mesmo aparelho.</li>
        <li>💡 <b>Rosca E27.</b> Se você tem soquete de lâmpada, você já tem o ponto de instalação. Sem obra, sem furar teto.</li>
        <li>🎛️ <b>Controle remoto.</b> Ligue e ajuste do sofá ou da cama.</li>
        <li>🔄 <b>Base giratória</b> para direcionar o ar para onde você precisa.</li>
        <li>🛏️ <b>Para quarto, sala e ambientes pequenos.</b></li>
      </ul>
      <h3>💥 Faça a conta</h3>
      <p>Um aparelho que ventila e ilumina por <b>R$ 99,99</b>, sem instalação complicada e sem ocupar espaço no chão.</p>
      <h3>📦 Informações</h3>
      <ul>
        <li>Tamanho aproximado da embalagem: 20 x 19 x 10 cm</li>
        <li>Confira se o seu soquete é do tipo E27 antes de comprar.</li>
        <li>Atendimento direto para tirar dúvidas antes de comprar.</li>
      </ul>
      <p><b>Quem espera o calor passar, passa calor.</b> Clique em comprar agora.</p>`
  }
];

// AVALIAÇÕES
// Modelos para você EDITAR. Cada um tem "exemplo: true", que mostra o aviso amarelo e a etiqueta "EXEMPLO" no site.
// Quando colocar o depoimento REAL de um cliente que comprou: troque nome, cidade, produto, data e texto,
// e APAGUE a parte "exemplo: true," daquele item. Só então ele aparece como "Compra verificada".
const avaliacoes = [
  { exemplo: false, nome: "Emerson Prado", cidade: "Balneario Camboriu - SC", estrelas: 5, produto: "Kit de Ferramentas 115 em 1 com Chaves de Precisão Magnéticas", data: "27/11/2026",
    texto: "Valeu a pena pois estou usando bastante no dia a dia." },
  { exemplo: false, nome: "Sonia Maria", cidade : "Santos - SP", estrelas: 5, produto: "Aquecedor + Ar Condicionado 2 em 1 de Parede", data: "22/11/2026",
    texto: "Produto de ótima qualidade , meus netos adoraram " },
  { exemplo: false, nome: "Marcos Augusto", cidade: "Niteroi - RJ", estrelas: 5, produto: "Aquecedor + Ar Condicionado 2 em 1 de Parede", data: "01/12/2026",
    texto: "Chegou bem antes do prazo gostei bastante." }
];

// ===== UTILIDADES =====
const $ = id => document.getElementById(id);
const brl = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const pad = n => String(n).padStart(2, "0");
const achar = id => produtos.find(p => p.id === Number(id));

function toast(msg){
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove("show"), 2200);
}

// ===== CARRINHO (guarda no navegador) =====
let carrinho = (() => {
  try {
    const salvo = JSON.parse(localStorage.getItem("dc_carrinho") || "{}");
    return Object.fromEntries(Object.entries(salvo).filter(([id, q]) => achar(id) && Number.isInteger(q) && q > 0 && q <= 20));
  } catch { return {}; }
})();

function salvarCarrinho(){
  try { localStorage.setItem("dc_carrinho", JSON.stringify(carrinho)); } catch {}
  $("qtd").textContent = Object.values(carrinho).reduce((a, b) => a + b, 0);
}

function adicionar(id){
  carrinho[id] = (carrinho[id] || 0) + 1;
  salvarCarrinho();
  toast("Produto adicionado ao carrinho");
  abrirCarrinho();
}

function alterarQtd(id, delta){
  carrinho[id] = (carrinho[id] || 0) + delta;
  if (carrinho[id] <= 0) delete carrinho[id];
  salvarCarrinho();
  abrirCarrinho();
}

function totalCarrinho(){
  return Object.entries(carrinho).reduce((soma, [id, q]) => soma + achar(id).por * q, 0);
}

function abrirCarrinho(){
  const ids = Object.keys(carrinho);
  let html = "<h2>🛒 Seu carrinho</h2>";
  if (!ids.length){
    html += '<p class="lead">Seu carrinho está vazio.</p><button class="btn" style="width:100%;margin-top:16px" onclick="fecharModal()">Ver ofertas</button>';
  } else {
    html += ids.map(id => {
      const p = achar(id), q = carrinho[id];
      return `
        <div class="item-carrinho">
          <img src="${p.fotos[0].src}" alt="">
          <div class="info"><b>${p.nome}</b><span>${brl(p.por)}</span></div>
          <div class="qtd-ctrl">
            <button onclick="alterarQtd(${p.id}, -1)" aria-label="Diminuir">−</button>
            <b>${q}</b>
            <button onclick="alterarQtd(${p.id}, 1)" aria-label="Aumentar">+</button>
          </div>
        </div>`;
    }).join("");
    html += `
      <div class="total-carrinho"><span>Total</span><b>${brl(totalCarrinho())}</b></div>
      <button class="btn" style="width:100%" onclick="abrirCheckout()">Ir para o pagamento</button>
      <button class="btn-sec" onclick="finalizarWhatsApp()">Finalizar pelo WhatsApp</button>
      <button class="btn-sec" onclick="fecharModal()">Continuar comprando</button>
      <p class="nota">Frete e prazo de entrega combinados no atendimento, conforme seu CEP.</p>`;
  }
  $("modalConteudo").innerHTML = html;
  $("modal").classList.add("show");
}

function finalizarWhatsApp(){
  const linhas = Object.entries(carrinho).map(([id, q]) => {
    const p = achar(id);
    return `• ${q}x ${p.nome} — ${brl(p.por * q)}`;
  });
  const msg = `Olá! Quero finalizar este pedido na Drop Center:\n\n${linhas.join("\n")}\n\nTotal: ${brl(totalCarrinho())}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
}

// ===== CHECKOUT INFINITEPAY =====
function abrirCheckout(){
  const campo = (n, rotulo, extra = "") => `<label class="${n}">${rotulo}<input name="${n}" ${n === "complemento" ? "" : "required"} ${extra}></label>`;
  $("modalConteudo").innerHTML = `
    <h2>📦 Dados de entrega</h2>
    <p class="lead">Total: <b>${brl(totalCarrinho())}</b>. O pagamento é feito na página segura da InfinitePay.</p>
    <form class="checkout" onsubmit="pagar(event)">
      ${campo("nome", "Nome completo", 'autocomplete="name"')}
      ${campo("email", "E-mail", 'type="email" autocomplete="email"')}
      ${campo("telefone", "WhatsApp com DDD", 'type="tel" autocomplete="tel" pattern="[0-9 ()+\\-]{10,}"')}
      ${campo("cep", "CEP", 'inputmode="numeric" pattern="[0-9]{5}-?[0-9]{3}" onchange="buscarCep(this)"')}
      ${campo("rua", "Rua")}
      ${campo("numero", "Número")}
      ${campo("complemento", "Complemento (opcional)")}
      ${campo("bairro", "Bairro")}
      ${campo("cidade", "Cidade")}
      ${campo("uf", "UF", 'maxlength="2"')}
      <p class="erro-pag" role="alert"></p>
      <button class="btn">Pagar agora</button>
    </form>`;
  $("modal").classList.add("show");
}

async function buscarCep(input){
  const cep = input.value.replace(/\D/g, "");
  if (cep.length !== 8) return;
  try {
    const d = await (await fetch(`https://viacep.com.br/ws/${cep}/json/`)).json();
    const f = input.form.elements;
    for (const [campo, valor] of [["rua", d.logradouro], ["bairro", d.bairro], ["cidade", d.localidade], ["uf", d.uf]])
      if (valor) f[campo].value = valor;
  } catch {}
}

async function pagar(e){
  e.preventDefault();
  const btn = e.target.querySelector("button");
  const aviso = e.target.querySelector(".erro-pag");
  aviso.textContent = "";
  btn.disabled = true; btn.textContent = "Abrindo pagamento...";
  try {
    const r = await fetch(API_PEDIDO, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ carrinho, cliente: Object.fromEntries(new FormData(e.target)) })
    });
    const d = await r.json();
    if (!r.ok || !d.url) throw new Error(d.erro);
    const destino = new URL(d.url);
    if (destino.protocol !== "https:" || !/(^|\.)infinitepay\.(io|com\.br)$/.test(destino.hostname)) throw new Error("Endereço de pagamento inválido.");
    location.href = destino.href;
  } catch (erro) {
    aviso.textContent = erro instanceof TypeError
      ? "Não foi possível falar com o servidor. Abra a loja pelo mesmo endereço cadastrado em SITE_URL."
      : erro.message || "Não foi possível abrir o pagamento.";
    btn.disabled = false; btn.textContent = "Pagar agora";
  }
}

// Volta da InfinitePay
function retornoPagamento(){
  if (!new URLSearchParams(location.search).has("transaction_nsu")) return;
  carrinho = {};
  salvarCarrinho();
  $("modalConteudo").innerHTML = '<h2>✅ Obrigado pela compra!</h2><p class="lead">Assim que o pagamento for confirmado, recebemos seus dados de entrega. Guarde o comprovante da InfinitePay.</p>';
  $("modal").classList.add("show");
  history.replaceState(null, "", location.pathname);
}

// ===== GALERIA =====
function galeria(p, prefixo){
  return `
    <div class="galeria">
      <img class="principal" id="${prefixo}-principal" src="${p.fotos[0].src}" alt="${p.nome}">
      <div class="thumbs">
        ${p.fotos.map((f, i) => `
          <button class="thumb ${i === 0 ? "ativo" : ""}" title="${f.legenda}" aria-label="${f.legenda}"
            onclick="trocarFoto('${prefixo}', ${p.id}, ${i}, this)">
            <img src="${f.src}" alt="">
          </button>`).join("")}
      </div>
      <div class="legenda" id="${prefixo}-legenda">${p.fotos[0].legenda}</div>
    </div>`;
}

function trocarFoto(prefixo, id, i, btn){
  const f = achar(id).fotos[i];
  $(prefixo + "-principal").src = f.src;
  $(prefixo + "-legenda").textContent = f.legenda;
  btn.parentElement.querySelectorAll(".thumb").forEach(t => t.classList.remove("ativo"));
  btn.classList.add("ativo");
}

// ===== PRODUTOS =====
function renderProdutos(lista){
  $("grid").innerHTML = lista.map(p => `
    <article class="produto">
      ${p.de ? `<span class="badge">-${Math.round((1 - p.por / p.de) * 100)}%</span>` : ""}
      ${galeria(p, "card" + p.id)}
      <h3>${p.nome}</h3>
      <div class="specs">${p.specs}</div>
      ${p.de ? `<div class="de">De ${brl(p.de)}</div>` : ""}
      <div class="por">${brl(p.por)}</div>
      <div class="mini-timer" data-mini>⏳ Termina em --</div>
      <div class="parc">ou 12x de ${brl(p.por / 12)} (consulte juros)</div>
      <button class="btn" onclick="adicionar(${p.id})">Comprar agora</button>
      <button class="btn-sec" onclick="abrirModal(${p.id})">Ver descrição completa</button>
      <div class="nota">${p.nota}</div>
    </article>`).join("") || "<p>Nenhum produto encontrado.</p>";
  tick();
}

function abrirModal(id){
  const p = achar(id);
  $("modalConteudo").innerHTML = `
    ${galeria(p, "modal" + p.id)}
    <h2>${p.nome}</h2>
    <div class="por">${brl(p.por)}</div>
    ${p.descricao}
    <button class="btn" style="width:100%;margin-top:20px" onclick="adicionar(${p.id})">Comprar agora</button>`;
  $("modal").classList.add("show");
}

function fecharModal(){ $("modal").classList.remove("show"); }
document.addEventListener("keydown", e => { if (e.key === "Escape") fecharModal(); });

$("btnCarrinho").onclick = abrirCarrinho;
function buscar(rolar){
  const palavras = norm($("busca").value.trim()).split(/\s+/);
  const achados = produtos.filter(p => palavras.every(w => norm(p.nome + " " + p.specs).includes(w)));
  renderProdutos(achados);
  if (!achados.length) $("grid").innerHTML = '<p>Nenhum produto encontrado. Tente outra palavra, como "ventilador" ou "fogão".</p>';
  if (rolar) $("produtos").scrollIntoView({ behavior: "smooth" });
}
$("busca").oninput = () => buscar(false);
$("busca").onkeydown = e => { if (e.key === "Enter") { buscar(true); e.target.blur(); } };
document.querySelector(".search button").onclick = () => buscar(true);

// ===== AVALIAÇÕES (só reais) =====
function renderAvaliacoes(){
  const box = $("reviews");
  if (!avaliacoes.length){
    const link = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá! Quero conhecer a Drop Center.")}`;
    box.innerHTML = `
      <div class="card" style="grid-column:1/-1;text-align:center">
        <h3>Ainda não temos avaliações publicadas</h3>
        <p>Estamos começando e só mostramos opiniões de clientes reais. Tire suas dúvidas antes de comprar, direto com a nossa equipe.</p>
        <p><a class="btn" style="margin-top:10px" href="${link}" target="_blank" rel="noopener">Falar no WhatsApp</a></p>
      </div>`;
    return;
  }
  const aviso = $("aviso");
  if (avaliacoes.some(r => r.exemplo)){
    aviso.style.display = "block";
    aviso.textContent = "ATENÇÃO: há modelos de avaliação na tela. Troque pelos depoimentos reais e apague \"exemplo: true\" de cada item antes de publicar a loja.";
  }
  box.innerHTML = avaliacoes.map(r => `
    <div class="card">
      <div class="stars">${"★".repeat(r.estrelas)}${"☆".repeat(5 - r.estrelas)}</div>
      <p>“${r.texto}”</p>
      <div class="autor">${r.nome}
        <small class="${r.exemplo ? "sel-exemplo" : ""}">${r.exemplo ? "EXEMPLO (modelo)" : "Compra verificada"} • ${r.cidade}</small>
        ${r.produto ? `<small class="rev-meta">${r.produto}${r.data ? " • " + r.data : ""}</small>` : ""}
      </div>
    </div>`).join("");
}

// ===== CONTAGEM REGRESSIVA (data fixa e real) =====
let intervalo;
function tick(){
  const fim = new Date(PROMO_FIM).getTime();
  const ini = new Date(PROMO_INICIO).getTime();
  const diff = fim - Date.now();
  if (diff <= 0){
    document.querySelectorAll("#promoBar, #heroTimer, [data-mini]").forEach(e => e.style.display = "none");
    clearInterval(intervalo);
    return;
  }
  const d = Math.floor(diff / 864e5);
  const h = Math.floor(diff % 864e5 / 36e5);
  const m = Math.floor(diff % 36e5 / 6e4);
  const s = Math.floor(diff % 6e4 / 1e3);
  const curto = `${d ? d + "d " : ""}${pad(h)}h ${pad(m)}m ${pad(s)}s`;
  document.querySelectorAll("[data-timer]").forEach(e => e.textContent = curto);
  document.querySelectorAll("[data-mini]").forEach(e => e.textContent = "⏳ Termina em " + curto);
  $("tD").textContent = pad(d);
  $("tH").textContent = pad(h);
  $("tM").textContent = pad(m);
  $("tS").textContent = pad(s);
  $("barraTempo").style.width = Math.max(0, Math.min(100, diff / (fim - ini) * 100)) + "%";
}

// ===== INICIAR =====
renderProdutos(produtos);
renderAvaliacoes();
salvarCarrinho();
retornoPagamento();
intervalo = setInterval(tick, 1000);
