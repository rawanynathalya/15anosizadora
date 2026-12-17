const CONFIG = window.INVITE_CONFIG || {};
const PARTY_DATE = new Date("2027-02-27T20:00:00-03:00");
const intro = document.getElementById("intro");
const invitation = document.getElementById("invitation");
const sparkleLayer = document.getElementById("sparkles");

for (let i = 0; i < 18; i++) {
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
    intro.classList.remove("leaving");
    invitation.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 850);
});

function updateCountdown() {
  let diff = PARTY_DATE.getTime() - Date.now();
  if (diff <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach((id) => {
      document.getElementById(id).textContent = "0";
    });
    return;
  }
  const days = Math.floor(diff / 86400000);
  diff %= 86400000;
  const hours = Math.floor(diff / 3600000);
  diff %= 3600000;
  const minutes = Math.floor(diff / 60000);
  diff %= 60000;
  const seconds = Math.floor(diff / 1000);
  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}
updateCountdown();
setInterval(updateCountdown, 1000);

const rsvpForm = document.getElementById("rsvpForm");
const formHelp = document.getElementById("formHelp");

function openWhatsAppUrl(url) {
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (isMobile) {
    window.location.href = url;
    return;
  }
  const popup = window.open(url, "_blank", "noopener,noreferrer");
  if (!popup || popup.closed || typeof popup.closed === "undefined") {
    window.location.href = url;
  }
}

rsvpForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const nameInput = document.getElementById("guestName");
  const countSelect = document.getElementById("guestCount");
  const name = nameInput.value.trim();
  const quantity = countSelect.value;
  const phone = String(CONFIG.whatsappNumber || "").replace(/\D/g, "");

  if (!name) {
    formHelp.innerHTML = "Por favor, preencha seu <strong>nome completo</strong> antes de enviar.";
    nameInput.focus();
    return;
  }

  if (!phone) {
    formHelp.textContent = "Número do WhatsApp não configurado no momento.";
    return;
  }

  const pluralText = Number(quantity) === 1 ? "1 pessoa" : `${quantity} pessoas`;
  const message = `Olá! Confirmo minha presença nos 15 anos da Izadora.\nNome: ${name}\nQuantidade de pessoas: ${pluralText}.`;
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  formHelp.innerHTML = `Confirmação preparada para <strong>${name}</strong> (${pluralText}). Abrindo o WhatsApp... Se não abrir sozinho, <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">toque aqui para enviar</a>.`;

  openWhatsAppUrl(whatsappUrl);
});
