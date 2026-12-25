
// ========================================
// ALWAYS START AT THE TOP OF THE PAGE
// ========================================

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

if (window.location.hash) {
  history.replaceState(
    null,
    "",
    window.location.pathname + window.location.search
  );
}

function resetPagePosition() {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

resetPagePosition();

window.addEventListener("load", resetPagePosition);
window.addEventListener("pageshow", resetPagePosition);


// ========================================
// ENVELOPE OPENING AND BACKGROUND MUSIC
// ========================================

const envelopeScreen = document.getElementById("envelopeScreen");
const envelope = document.getElementById("envelope");
const openInvitationButton = document.getElementById("openInvitation");

const backgroundMusic = document.getElementById("backgroundMusic");
const musicControl = document.getElementById("musicControl");

let invitationOpened = false;

if (backgroundMusic) {
  backgroundMusic.loop = true;
  backgroundMusic.volume = 0.45;
}

function updateMusicButton() {
  if (!musicControl || !backgroundMusic) return;

  const isPlaying = !backgroundMusic.paused;

  musicControl.classList.toggle("is-playing", isPlaying);
  musicControl.setAttribute("aria-pressed", String(isPlaying));
  musicControl.setAttribute(
    "aria-label",
    isPlaying ? "Pause background music" : "Play background music"
  );

  const musicLabel = musicControl.querySelector(".music-label");

  if (musicLabel) {
    musicLabel.textContent = isPlaying ? "MUSIC ON" : "MUSIC OFF";
  }
}

function startBackgroundMusic() {
  if (!backgroundMusic) return;

  const playAttempt = backgroundMusic.play();

  if (playAttempt && typeof playAttempt.then === "function") {
    playAttempt
      .then(updateMusicButton)
      .catch(function () {
        updateMusicButton();
      });
  } else {
    updateMusicButton();
  }
}

function openInvitation() {
  if (invitationOpened) return;

  invitationOpened = true;

  if (openInvitationButton) {
    openInvitationButton.disabled = true;
    openInvitationButton.textContent = "OPENING...";
  }

  if (envelope) {
    envelope.classList.add("is-opening");
  }

  // Music begins after the visitor clicks the envelope.
  startBackgroundMusic();

  // Reveal the existing invitation after the envelope animation.
  window.setTimeout(function () {
    if (envelopeScreen) {
      envelopeScreen.classList.add("is-hidden");
    }

    document.body.classList.remove("invitation-locked");

    if (musicControl) {
      musicControl.hidden = false;
      updateMusicButton();
    }
  }, 1300);
}

if (openInvitationButton) {
  openInvitationButton.addEventListener("click", openInvitation);
}


// ========================================
// MUSIC PLAY / PAUSE CONTROL
// ========================================

if (musicControl && backgroundMusic) {
  musicControl.addEventListener("click", function () {
    if (backgroundMusic.paused) {
      startBackgroundMusic();
    } else {
      backgroundMusic.pause();
      updateMusicButton();
    }
  });

  backgroundMusic.addEventListener("play", updateMusicButton);
  backgroundMusic.addEventListener("pause", updateMusicButton);
  backgroundMusic.addEventListener("error", updateMusicButton);
}


// ========================================
// GUEST ROLE ASSIGNMENTS
// ========================================

const guests = {

  // 18 ROSES
  "vladimir bergavera": ["18 Roses"],
  "abdul rahman ali miya": ["18 Roses"],
  "vassili bergavera": ["18 Roses"],
  "khimi argel": ["18 Roses"],
  "kenzo niño ngojo": ["18 Roses"],
  "daniel sebastian de rosa": ["18 Roses"],
  "rhon andrew ontoy": ["18 Roses"],
  "rod denver cagape": ["18 Roses"],
  "ashton misa": ["18 Roses"],
  "kody mhyr engalgado": ["18 Roses"],
  "francis adriane ontoy": ["18 Roses"],
  "jussetine christ eder": ["18 Roses"],
  "cedric paolo pamplona": ["18 Roses"],
  "prince allaine omila": ["18 Roses", "18 Shots"],
  "khenjie niño ngojo": ["18 Roses"],
  "eduardo bergavera, sr.": ["18 Roses"],
  "jay aldrin cainglet": ["18 Roses"],
  "eduardo bergavera, jr.": ["18 Roses"],

  // 18 CANDLES
  "frances marvie padayao": ["18 Candles", "18 Shots"],
  "lizette dionne estremos": ["18 Candles"],
  "daria novie galaura": ["18 Candles", "18 Shots"],
  "jochelle grayce quijano": ["18 Candles", "18 Shots"],
  "robb christinele suaybaguio": ["18 Candles"],
  "reanne desiree engalgado": ["18 Candles", "18 Shots"],
  "sherence rose beth zamora": ["18 Candles", "18 Shots"],
  "alexiandria maggay": ["18 Candles"],
  "catherine lugana": ["18 Candles"],
  "aj nicole lopez": ["18 Candles", "18 Shots"],
  "daniela brythe ferolino": ["18 Candles"],
  "althea amanda lagata": ["18 Candles"],
  "maria charmaine veronica salvacion": ["18 Candles"],
  "gabrielle rolaine sagmit": ["18 Candles"],
  "princess irish bernal": ["18 Candles"],
  "jaydhen nicole librero": ["18 Candles"],
  "francesca dominique orilliano": ["18 Candles"],
  "fumiko ela guisinga": ["18 Candles"],

  // 18 TREASURES
  "rein jandi ceniza": ["18 Treasures", "18 Shots"],
  "veeyanah bergavera": ["18 Treasures"],
  "ada lyn roque": ["18 Treasures", "18 Shots"],
  "gabrielle adelaide retulla": ["18 Treasures"],
  "faithlyn joy sarno": ["18 Treasures"],
  "shanthea mae bering": ["18 Treasures"],
  "wendy sophia flores": ["18 Treasures"],
  "keisha zhelene dasilao": ["18 Treasures"],
  "wayne antoinete bawi-in": ["18 Treasures"],
  "theia imari cagape": ["18 Treasures"],
  "sharifah cate mahinay": ["18 Treasures"],
  "princess luz valerie paica": ["18 Treasures"],
  "rovie mae cabutaje": ["18 Treasures"],
  "princess cindy elivera": ["18 Treasures"],
  "fhyra keath asuncion": ["18 Treasures"],
  "tristan ella mateo": ["18 Treasures"],
  "yvonne sofia delos nieves": ["18 Treasures"],
  "ariella may bautista": ["18 Treasures"],

  // 18 SHOTS
  "ethann jay talisic": ["18 Shots"],
  "kc marie dalauta": ["18 Shots"],
  "aerielle ilaguison": ["18 Shots"],
  "kurt jian rodriguez": ["18 Shots"],
  "estelou may celis": ["18 Shots"],
  "beyonce fleur castro": ["18 Shots"],
  "armado ngojo": ["18 Shots"],
  "wendy sofia delos nieves": ["18 Shots"],
  "edlyn misa": ["18 Shots"]
};


// ========================================
// NAME NORMALIZATION
// ========================================

function normalizeName(name) {
  return name
    .normalize("NFC")
    .trim()
    .toLocaleLowerCase("en")
    .replace(/\s+/g, " ");
}


// ========================================
// GUEST ROLE CHECKER
// ========================================

const roleForm = document.getElementById("roleForm");
const guestNameInput = document.getElementById("guestName");
const roleResult = document.getElementById("roleResult");

if (roleForm && guestNameInput && roleResult) {
  roleForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const enteredName = normalizeName(guestNameInput.value);

    if (!enteredName) {
      roleResult.textContent = "Please enter your full name.";
      return;
    }

    const assignedRoles = guests[enteredName];

    if (assignedRoles) {
      const safeName = guestNameInput.value.trim()
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

      roleResult.innerHTML = `
        <p>Welcome, ${safeName}!</p>
        <p>Your assigned role${assignedRoles.length > 1 ? "s are" : " is"}:</p>
        <strong>${assignedRoles.join(" & ")}</strong>
      `;
    } else {
      roleResult.textContent =
        "We couldn't find your name. Please check your spelling or contact the celebrant.";
    }
  });
}


// ========================================
// COUNTDOWN
// ========================================

const eventDate = new Date(
  "2027-01-16T18:00:00+08:00"
).getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = eventDate - now;

  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");
  const countdownElement = document.getElementById("countdown");

  if (
    !daysElement ||
    !hoursElement ||
    !minutesElement ||
    !secondsElement
  ) {
    return;
  }

  if (distance <= 0) {
    daysElement.textContent = "00";
    hoursElement.textContent = "00";
    minutesElement.textContent = "00";
    secondsElement.textContent = "00";

    if (countdownElement) {
      countdownElement.textContent = "The celebration has begun!";
    }

    return;
  }

  const days = Math.floor(
    distance / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) /
    (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (distance % (1000 * 60 * 60)) /
    (1000 * 60)
  );

  const seconds = Math.floor(
    (distance % (1000 * 60)) / 1000
  );

  daysElement.textContent = String(days).padStart(2, "0");
  hoursElement.textContent = String(hours).padStart(2, "0");
  minutesElement.textContent = String(minutes).padStart(2, "0");
  secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);
