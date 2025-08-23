// =======================
// RELÓGIO
// =======================
function atualizarRelogio() {
  const agora = new Date();

  const horas    = String(agora.getHours()).padStart(2, '0');
  const minutos  = String(agora.getMinutes()).padStart(2, '0');
  const segundos = String(agora.getSeconds()).padStart(2, '0');

  document.getElementById("clock").innerHTML =
    `${horas}:${minutos}:<span class="segundos">${segundos}</span>`;

  const diasSemana = [
    "domingo", "segunda-feira", "terça-feira", "quarta-feira",
    "quinta-feira", "sexta-feira", "sábado"
  ];

  const meses = [
    "janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho",
    "agosto", "setembro", "outubro", "novembro", "dezembro"
  ];

  const diaSemana = diasSemana[agora.getDay()];
  const dia       = agora.getDate();
  const mes       = meses[agora.getMonth()];
  const ano       = agora.getFullYear();

  document.getElementById("date").textContent =
    `${diaSemana}, ${dia} de ${mes} de ${ano}`;
}

// Atualiza o relógio a cada segundo usando o setInterval proposto
setInterval(atualizarRelogio, 1000);
atualizarRelogio();

// =======================
// TEMA
// =======================
const botaoTema = document.getElementById("themeToggle");

botaoTema.addEventListener("click", () => {
  const body = document.body;
  body.classList.toggle("dark");
  body.classList.toggle("light");

  if (body.classList.contains("dark")) {
    botaoTema.textContent = "☀️ Modo Claro";
  } else {
    botaoTema.textContent = "🌙 Modo Escuro";
  }
});
