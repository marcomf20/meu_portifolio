const chat = document.getElementById("chat");
const form = document.getElementById("form");
const input = document.getElementById("input");

const PERFIL = {
  nome: "Marcos Felipe",
  site: "https://marcosmfbs.tech/",
  github: "https://github.com/marcomf20",
  linkedin: "https://www.linkedin.com/",
  email: "marcosmfbs@gmail.com",
  whatsapp: "https://wa.me/5511963018189"
};

const PROJETOS = [
  { nome: "Portfólio", desc: "Site com seção Sobre, Projetos e Contato.", link: PERFIL.site },
  { nome: "Tela de login/cadastro (Flask)", desc: "Login + cadastro com confirmação por e-mail.", link: "https://github.com/marcomf20/login_cadastro" },
  { nome: "Jogo da Forca (Python)", desc: "Projeto de lógica com contagem de tentativas.", link: "https://github.com/marcomf20/Jogo_da_forca" },
  { nome: "Sites HTML/CSS", desc: "Layouts responsivos e estilizados (cards, grids, hero).", link: PERFIL.github }
];

function addMsg(tipo, texto){
  const div = document.createElement("div");
  div.className = `msg ${tipo}`;
  div.innerHTML = texto;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function link(a, url){
  return `<a href="${url}" target="_blank" rel="noopener noreferrer">${a}</a>`;
}

function normalizar(t){
  return t
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // tira acentos
    .trim();
}

function respostaBot(texto){
  const t = normalizar(texto);

  // atalhos
  if (t === "sobre" || t.includes("quem e") || t.includes("quem é") || t.includes("sobre voce") || t.includes("sobre você")){
    return `Sou o <b>Marcos AI</b> 🤖<br>
    Eu apresento o <b>${PERFIL.nome}</b> e os projetos dele.<br>
    Quer ver <b>projetos</b>, <b>skills</b> ou <b>contato</b>?`;
  }

  if (t.includes("projeto") || t === "projetos" || t.includes("portfolio")){
    const lista = PROJETOS.map(p =>
      `• <b>${p.nome}</b> — ${p.desc}<br>${link("Abrir", p.link)}`
    ).join("<br><br>");

    return `<b>Principais projetos:</b><br><br>${lista}`;
  }

  if (t.includes("skill") || t.includes("tecnologia") || t.includes("stack") || t === "skills"){
    return `Algumas skills do ${PERFIL.nome}:<br>
    • HTML, CSS, JavaScript<br>
    • Python (Flask) e banco de dados (SQLite/MySQL)<br>
    • Git/GitHub e deploy básico<br>
    • Organização/estoque e processos (experiência profissional)<br><br>
    Quer os <b>links</b> ou <b>contato</b>?`;
  }

 if (t.includes("contato") || t.includes("email") || t.includes("linkedin") || t.includes("whatsapp")) {
  return `Você pode falar com Marcos Felipe por aqui:

🌐 Site: https://marcosmfbs.tech/
💻 GitHub: https://github.com/marcomf20
🔗 LinkedIn: https://www.linkedin.com/in/marcos-felipe-730480241
✉️ Email: marcosmfbs@gmail.com
📱 WhatsApp: https://wa.me/5511963018189
`;
}

  if (t.includes("link") || t === "links"){
    return `Links rápidos:<br>
    • ${link("Meu site", PERFIL.site)}<br>
    • ${link("GitHub", PERFIL.github)}<br>
    • ${link("LinkedIn", PERFIL.linkedin)}`;
  }

  if (t.includes("ola") || t.includes("oi") || t.includes("e ai") || t.includes("bom dia") || t.includes("boa tarde") || t.includes("boa noite")){
    return `Oi! 👋 Eu sou o Marcos AI.<br>
    Pergunte: <b>projetos</b>, <b>skills</b>, <b>sobre</b>, <b>contato</b> ou <b>links</b>.`;
  }

  return `Não entendi 😅<br>
  Tenta uma dessas: <b>projetos</b> • <b>skills</b> • <b>sobre</b> • <b>contato</b> • <b>links</b>`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = input.value.trim();
  if(!texto) return;

  addMsg("user", texto);
  input.value = "";

  setTimeout(() => addMsg("bot", respostaBot(texto)), 250);
});

// mensagem inicial
addMsg("bot", `Oi! Eu sou o <b>Marcos AI</b> 🤖<br>
Pergunte: <b>projetos</b>, <b>skills</b>, <b>sobre</b>, <b>contato</b> ou <b>links</b>.`);

const btnTheme = document.getElementById("toggleTheme");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  document.body.classList.add("light");
  btnTheme.textContent = "☀️";
}

btnTheme.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  localStorage.setItem("theme", isLight ? "light" : "dark");
  btnTheme.textContent = isLight ? "☀️" : "🌙";
});

// animação ao rolar
const reveals = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) e.target.classList.add("show");
  });
}, { threshold: 0.12 });

reveals.forEach((el) => io.observe(el));