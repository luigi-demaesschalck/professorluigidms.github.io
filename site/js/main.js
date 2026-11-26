/* ===== Configuração ===== */
const WA = "5531973490482";
const MSGS = {
  hero: "Olá, Luigi! Vi seu site e gostaria de saber mais sobre as aulas de inglês.",
  aulas: "Olá, Luigi! Quero entender qual tipo de aula é ideal para mim.",
  carreira: "Olá, Luigi! Quero usar o inglês para crescer profissionalmente. Podemos conversar?",
  contato: "Olá, Luigi! Gostaria de conversar sobre o meu objetivo com o inglês."
};
const waLink = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

/* Links de WhatsApp por contexto */
document.querySelectorAll("[data-wa]").forEach((a) => {
  a.href = waLink(MSGS[a.dataset.wa] || MSGS.hero);
  a.target = "_blank";
  a.rel = "noopener";
});

/* Menu hambúrguer */
const btn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
btn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
  btn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
});
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  menu.classList.remove("open"); btn.setAttribute("aria-expanded", "false");
}));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") menu.classList.remove("open"); });

/* Animação ao rolar */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

document.getElementById("ano").textContent = new Date().getFullYear();

/* ===== Diagnóstico de nível ===== */
const QUESTIONS = [
  { q: "Qual é o seu principal objetivo com o inglês?", o: ["Carreira e trabalho", "Viagem ou intercâmbio", "Provas e escola", "Conversar com confiança"], goal: true },
  { q: "Complete: “She ___ to work every day.”", o: ["go", "goes", "going", "is go"], a: 1 },
  { q: "O que significa “I've been living here for two years”?", o: ["Vou morar aqui por dois anos", "Moro aqui há dois anos", "Morei aqui dois anos atrás", "Não sei"], a: 1 },
  { q: "Escolha a frase correta:", o: ["If I would have time, I call you.", "If I had time, I would call you.", "If I have time, I would called you.", "Não sei"], a: 1 },
  { q: "Como você se sente numa conversa em inglês?", o: ["Travo totalmente", "Entendo um pouco, mas não respondo", "Consigo me virar com esforço", "Converso bem, quero refinar"], s: [0, 1, 2, 3] },
  { q: "Com que frequência você tem contato com inglês?", o: ["Quase nunca", "Às vezes (séries, músicas)", "Toda semana", "Todos os dias"], s: [0, 0, 1, 1] }
];
const quiz = document.getElementById("quiz");
let step = 0, score = 0, goal = "";

function render() {
  if (step >= QUESTIONS.length) return result();
  const item = QUESTIONS[step];
  quiz.innerHTML = `
    <div class="progress" role="progressbar" aria-valuenow="${step}" aria-valuemin="0" aria-valuemax="${QUESTIONS.length}"><i style="width:${(step / QUESTIONS.length) * 100}%"></i></div>
    <p class="small">Pergunta ${step + 1} de ${QUESTIONS.length}</p>
    <h3>${item.q}</h3>
    <div class="opts">${item.o.map((t, i) => `<button class="opt" data-i="${i}">${t}</button>`).join("")}</div>`;
  quiz.querySelectorAll(".opt").forEach((b) => b.addEventListener("click", () => answer(+b.dataset.i)));
}
function answer(i) {
  const item = QUESTIONS[step];
  if (item.goal) goal = item.o[i];
  else if (item.s) score += item.s[i];
  else if (i === item.a) score += 2;
  step++; render();
  quiz.querySelector("button")?.focus();
}
function result() {
  // pontuação máx: 6 (gramática) + 3 + 1 = 10
  const level = score <= 3 ? "Iniciante" : score <= 7 ? "Intermediário" : "Intermediário avançado";
  const tip = {
    "Iniciante": "Vamos construir sua base do zero, sem vergonha e com prática desde a primeira aula.",
    "Intermediário": "Você já tem base. O foco agora é destravar a fala e ganhar fluidez.",
    "Intermediário avançado": "Vamos refinar sua comunicação para situações reais e profissionais."
  }[level];
  const msg = `Olá, Luigi! Fiz o diagnóstico no seu site. Resultado: ${level}. Objetivo: ${goal}. Podemos conversar?`;
  quiz.innerHTML = `
    <p class="small">Seu ponto de partida sugerido</p>
    <p class="level">${level}</p>
    <p>${tip}</p>
    <div class="actions"><a class="btn" href="${waLink(msg)}" target="_blank" rel="noopener">Enviar resultado no WhatsApp</a>
    <button class="btn btn-ghost" id="restart">Refazer</button></div>
    <p class="small">Sem compromisso. Este é um diagnóstico rápido; na conversa inicial avaliamos com mais precisão.</p>`;
  document.getElementById("restart").onclick = () => { step = 0; score = 0; goal = ""; render(); };
}
render();
