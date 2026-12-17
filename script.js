const CONFIG = window.INVITE_CONFIG || {};
const PARTY_DATE = new Date("2027-02-27T20:00:00-03:00");

function openInvitationScreen() {
  const introEl = document.getElementById("intro");
  const invitationEl = document.getElementById("invitation");
  if (!invitationEl) return;

  if (introEl) {
    introEl.classList.add("leaving");
    window.setTimeout(() => {
      introEl.classList.add("hidden");
      introEl.classList.remove("leaving");
      invitationEl.classList.remove("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 650);
  } else {
    invitationEl.classList.remove("hidden");
  }
}

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("#openInvite");
  if (!trigger) return;
  event.preventDefault();
  openInvitationScreen();
});

const sparkleLayer = document.getElementById("sparkles");
if (sparkleLayer) {
  for (let i = 0; i < 18; i++) {
    const dot = document.createElement("span");
    dot.className = "sparkle";
    dot.style.left = `${8 + Math.random() * 84}%`;
    dot.style.top = `${8 + Math.random() * 84}%`;
    dot.style.animationDelay = `${Math.random() * 4}s`;
    sparkleLayer.appendChild(dot);
  }
}

function updateCountdown() {
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  let diff = PARTY_DATE.getTime() - Date.now();
  if (diff <= 0) {
    daysEl.textContent = "0";
    hoursEl.textContent = "0";
    minutesEl.textContent = "0";
    secondsEl.textContent = "0";
    return;
  }
  const days = Math.floor(diff / 86400000);
  diff %= 86400000;
  const hours = Math.floor(diff / 3600000);
  diff %= 3600000;
  const minutes = Math.floor(diff / 60000);
  diff %= 60000;
  const seconds = Math.floor(diff / 1000);
  daysEl.textContent = days;
  hoursEl.textContent = hours;
  minutesEl.textContent = minutes;
  secondsEl.textContent = seconds;
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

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

if (rsvpForm) {
  rsvpForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameInput = document.getElementById("guestName");
    const countSelect = document.getElementById("guestCount");
    const name = nameInput ? nameInput.value.trim() : "";
    const quantity = countSelect ? countSelect.value : "1";
    const phone = String(CONFIG.whatsappNumber || "").replace(/\D/g, "");

    if (!name) {
      if (formHelp) {
        formHelp.innerHTML = "Por favor, preencha seu <strong>nome completo</strong> antes de enviar.";
      }
      if (nameInput) nameInput.focus();
      return;
    }

    if (!phone) {
      if (formHelp) {
        formHelp.textContent = "Número do WhatsApp não configurado no momento.";
      }
      return;
    }

    const pluralText = Number(quantity) === 1 ? "1 pessoa" : `${quantity} pessoas`;
    const message = `Olá! Confirmo minha presença nos 15 anos da Izadora.\nNome: ${name}\nQuantidade de pessoas: ${pluralText}.`;
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    if (formHelp) {
      formHelp.innerHTML = `Confirmação preparada para <strong>${name}</strong> (${pluralText}). A abrir o WhatsApp... Se não abrir sozinho, <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">toque aqui para enviar</a>.`;
    }

    openWhatsAppUrl(whatsappUrl);
  });
}
