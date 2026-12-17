const dataFesta = new Date("2027-02-27T20:00:00-03:00").getTime();

function atualizarContagem() {
  const agora = Date.now();
  const distancia = dataFesta - agora;
  const ids = ["dias", "horas", "minutos", "segundos"];
  if (distancia <= 0) {
    ids.forEach(id => document.getElementById(id).textContent = "0");
    return;
  }
  const valores = [
    Math.floor(distancia / (1000 * 60 * 60 * 24)),
    Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60)),
    Math.floor((distancia % (1000 * 60)) / 1000)
  ];
  ids.forEach((id, i) => document.getElementById(id).textContent = String(valores[i]).padStart(2, "0"));
}
atualizarContagem();
setInterval(atualizarContagem, 1000);

document.getElementById("form-rsvp").addEventListener("submit", function(event) {
  event.preventDefault();
  const nome = document.getElementById("nome").value.trim();
  const quantidade = document.getElementById("quantidade").value;
  if (!nome || !quantidade) return;
  const telefone = "5562993284854";
  const mensagem = `Olá! Confirmo minha presença nos 15 anos da Izadora.\\nNome: ${nome}\\nQuantidade de convidados: ${quantidade}.`;
  window.open(`https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`, "_blank");
});
