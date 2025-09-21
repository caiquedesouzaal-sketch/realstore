// LISTA DE BRAINROTS (com nomes, imagens, preço de venda e ganho por segundo)
const brainrots = [
  { nome: "Gattito Tacoto", raridade: "Galaxy", ganho: "2.9M/s", valor: "R$ 3,00", img: "img/Gattito Tacoto.png", desc: "Brainrot raro e poderoso" },
  { nome: "Job Job Job Sahur", raridade: "Gold", ganho: "5.7M/s", valor: "R$ 5,00", img: "img/JobJobJobSahur.png", desc: "Extremamente valioso" },
  { nome: "Karkerkar Kurkur", raridade: "Gold", ganho: "3.2M/s", valor: "R$ 4,00", img: "img/KarkerkarKurkur.png", desc: "Muito procurado" },
  { nome: "Las Vaquitas", raridade: "-", ganho: "3M/s", valor: "R$ 3,50", img: "img/LasVaquitas.png", desc: "Comum porém eficiente" },
  { nome: "La Vaca Saturno Saturnita", raridade: "Galaxy", ganho: "2.1M/s", valor: "R$ 2,90", img: "img/LaVacaSaturnoSaturnita.png", desc: "Raro e exclusivo" },
  { nome: "Los Hotspositos", raridade: "-", ganho: "20M/s", valor: "R$ 20,00", img: "img/LosHotspositos.png", desc: "Ultra raro" },
  { nome: "Los Hotsposito", raridade: "-", ganho: "15M/s", valor: "R$ 15,00", img: "img/LosHotsposito.png", desc: "Ultra raro" },
  { nome: "Los Tralalelitos", raridade: "Gold", ganho: "4.6M/s", valor: "R$ 4,50", img: "img/LosTralalelitos.png", desc: "Gold clássico" },
  { nome: "Sammyni Spyderini", raridade: "Normal", ganho: "1.9M/s", valor: "R$ 2,50", img: "img/SammyniSpyderini.png", desc: "Versão normal" },
  { nome: "Sammyni Spyderini Galaxy", raridade: "Galaxy", ganho: "2.2M/s", valor: "R$ 2,90", img: "img/SammyniSpyderiniGalaxy.png", desc: "Versão Galaxy" },
  { nome: "Sammyni Spyderini Gold", raridade: "Gold", ganho: "2.5M/s", valor: "R$ 2,90", img: "img/SammyniSpyderiniGold.png", desc: "Versão Gold" },

  // --------------------------
  // NOVOS BRAINROTS SECRET
  // --------------------------
  { nome: "Los Tralaleritos", raridade: "Secret", ganho: "3.5M/s", valor: "R$ 4,30", img: "img/lostralalelitosgalaxy.png", desc: "Versão secreta Galaxy" },
  { nome: "Chachechi", raridade: "Secret", ganho: "3.8M/a", valor: "R$ 4,00", img: "img/Chachechi38.png", desc: "Ultra raro e secreto" },
  { nome: "Sammyni Spyderini", raridade: "Secret", ganho: "3.9M/s", valor: "R$ 4,40", img: "img/Sammynigold.png", desc: "Versão secreta Gold" },
  { nome: "Los Spyderini", raridade: "Secret", ganho: "3.8M/e", valor: "R$ 4,00", img: "img/losspyderinisgalaxy.png", desc: "Versão secreta Galaxy" },
  { nome: "Extinct Tralalero", raridade: "Secret", ganho: "4.5M/a", valor: "R$ 6,50", img: "img/tralaleloextintogalaxy.png", desc: "Edição extinta e secreta" },
  { nome: "Quesadilla Crocodilo", raridade: "Secret", ganho: "6M/e", valor: "R$ 6,00", img: "img/Quesadilha.png", desc: "Bloodrot secreto e poderosíssimo" }
];

// SELECIONA O CONTAINER DE CARDS
const container = document.getElementById("cards-container");

// CRIA OS CARDS DINAMICAMENTE
brainrots.forEach((brainrot, index) => {
  const card = document.createElement("div");
  card.classList.add("card");

  // Delay progressivo para fade-in
  card.style.animation = `fadeIn 0.5s ease ${(index * 0.1)}s forwards`;

  card.innerHTML = `
    <img src="${brainrot.img}" alt="${brainrot.nome}">
    <h3>${brainrot.nome} (${brainrot.ganho})</h3>
    <p>Raridade: ${brainrot.raridade}</p>
    <p>Preço: ${brainrot.valor}</p>
    <div class="tooltip">${brainrot.desc}</div>
  `;

  container.appendChild(card);
});

// ADICIONA KEYFRAMES DE FADE-IN VIA JS
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px);}
  to { opacity: 1; transform: translateY(0);}
}`;
document.head.appendChild(styleSheet);

// --------------------------
// PARTICULAS NEON
// --------------------------
const particlesContainer = document.getElementById('particles-container');
const colors = ['#8a2be2', '#b19cd9', '#4b0082', '#9b30ff'];

for (let i = 0; i < 50; i++) {
  const particle = document.createElement('div');
  particle.classList.add('particle');

  const size = Math.random() * 6 + 4; // tamanho entre 4 e 10px
  particle.style.width = `${size}px`;
  particle.style.height = `${size}px`;
  particle.style.background = colors[Math.floor(Math.random() * colors.length)];

  particle.style.top = `${Math.random() * window.innerHeight}px`;
  particle.style.left = `${Math.random() * window.innerWidth}px`;

  particle.style.animationDuration = `${Math.random() * 10 + 5}s`; // 5s a 15s
  particle.style.animationDelay = `${Math.random() * 5}s`;

  particlesContainer.appendChild(particle);
}
