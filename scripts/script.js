// ===========================
// SELEÇÃO DE ELEMENTOS DO DOM
// ===========================
const clockElement = document.getElementById("clock");
const dateElement = document.getElementById("date");
const themeToggleButton = document.getElementById("themeToggle");
const body = document.body;

// =======================
// FUNÇÕES DO RELÓGIO
// =======================
function atualizarRelogio() {
  const agora = new Date();

  // Formata hora, minuto e segundo com dois dígitos
  const horas = String(agora.getHours()).padStart(2, '0');
  const minutos = String(agora.getMinutes()).padStart(2, '0');
  const segundos = String(agora.getSeconds()).padStart(2, '0');

  // Atualiza o relógio, mantendo a tag <span> para a animação
  clockElement.innerHTML = `${horas}:${minutos}:<span class="segundos">${segundos}</span>`;

  // Define os nomes para dias da semana e meses em português
  const diasSemana = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
  const meses = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

  // Formata a data completa
  const diaSemana = diasSemana[agora.getDay()];
  const dia = agora.getDate();
  const mes = meses[agora.getMonth()];
  const ano = agora.getFullYear();

  // Atualiza a data
  dateElement.textContent = `${diaSemana}, ${dia} de ${mes} de ${ano}`;
}

// =======================
// FUNÇÕES DO TEMA
// =======================

// Atualiza o texto e ícone do botão com base no tema atual
function atualizarBotaoTema(tema) {
  if (tema === 'dark') {
    themeToggleButton.textContent = "☀️ Modo Claro";
  } else {
    themeToggleButton.textContent = "🌙 Modo Escuro";
  }
}

// Carrega o tema salvo no localStorage ou define o padrão ('dark')
function carregarTema() {
  const temaSalvo = localStorage.getItem('theme') || 'dark';
  body.className = temaSalvo; // Define a classe no body
  atualizarBotaoTema(temaSalvo); // Atualiza o texto do botão
}

// Adiciona o evento de clique para alternar o tema
themeToggleButton.addEventListener("click", () => {
  // Verifica qual é o tema atual e define o novo
  const novoTema = body.classList.contains("dark") ? "light" : "dark";
  body.className = novoTema; // Aplica o novo tema

  // Salva o novo tema no localStorage
  localStorage.setItem('theme', novoTema);
  atualizarBotaoTema(novoTema);
});

// Inicializa o relógio e o tema ao carregar a página
carregarTema(); 
atualizarRelogio(); 
setInterval(atualizarRelogio, 1000);