const CONFIG = window.INVITE_CONFIG || {};
const PARTY_DATE = new Date("2027-02-27T20:00:00-03:00");
const intro = document.getElementById("intro");
const invitation = document.getElementById("invitation");
const sparkleLayer = document.getElementById("sparkles");

// Pequenos pontos de luz, discretos, para dar movimento sem competir com as flores.
for (let i = 0; i < 22; i++) {
  const dot = document.createElement("span");
  dot.className = "sparkle";
  dot.style.left = `${8 + Math.random() * 84}%`;
  dot.style.top = `${8 + Math.random() * 84}%`;
  dot.style.animationDelay = `${Math.random() * 4}s`;
  sparkleLayer.appendChild(dot);
}

document.getElementById("openInvite").addEventListener("click", () => {
  intro.classList.add("leaving");
  window.setTimeout(() => {
    intro.classList.add("hidden");
    invitation.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 850);
});

function updateCountdown() {
  let diff = PARTY_DATE.getTime() - Date.now();
  if (diff <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => document.getElementById(id).textContent = "0");
    return;
  }
  const days = Math.floor(diff / 86400000); diff %= 86400000;
  const hours = Math.floor(diff / 3600000); diff %= 3600000;
  const minutes = Math.floor(diff / 60000); diff %= 60000;
  const seconds = Math.floor(diff / 1000);
  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}
updateCountdown();
setInterval(updateCountdown, 1000);

document.getElementById("rsvpForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("guestName").value.trim();
  const quantity = document.getElementById("guestCount").value;
  const phone = (CONFIG.whatsappNumber || "").replace(/\D/g, "");
  if (!name) return;
  if (!phone) {
    document.getElementById("formHelp").textContent = "O número de WhatsApp ainda não foi configurado.";
    return;
  }
  const message = `Olá! Confirmo minha presença nos 15 anos da Izadora.\nNome: ${name}\nQuantidade de pessoas: ${quantity}.`;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
