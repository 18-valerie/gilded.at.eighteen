
// ========================================
// PREVENT UNWANTED MOBILE SCROLL RESTORATION
// ========================================

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

(function resetFreshPagePosition() {
  // Preserve intentional navigation to a section through a URL hash.
  if (window.location.hash) return;

  function goToTop() {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });
  }

  goToTop();

  document.addEventListener("DOMContentLoaded", goToTop, {
    once: true
  });

  window.addEventListener("pageshow", function () {
    if (!window.location.hash) {
      goToTop();
    }
  });
})();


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
  "eduardo d. bergavera, sr.": ["18 Roses"],
  "jay aldrin cainglet": ["18 Roses"],
  "eduardo d. bergavera, jr.": ["18 Roses"],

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
  "princess valerie luz paica": ["18 Treasures"],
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
// GUEST NAME SEARCH
// ========================================

const roleForm = document.getElementById("roleForm");
const guestNameInput = document.getElementById("guestName");
const roleResult = document.getElementById("roleResult");

function normalizeName(name) {
  return name
    .normalize("NFC")
    .trim()
    .toLocaleLowerCase("en")
    .replace(/\s+/g, " ");
}

if (roleForm && guestNameInput && roleResult) {
  roleForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const enteredName = normalizeName(guestNameInput.value);
    const assignedRoles = guests[enteredName];

    roleResult.innerHTML = "";

    if (!enteredName) {
      roleResult.innerHTML = `
        <div class="result-card">
          <h3>Please Enter Your Name</h3>
          <p class="result-message">
            Enter your full name to check your assigned role.
          </p>
        </div>
      `;
      return;
    }

    if (!assignedRoles) {
      roleResult.innerHTML = `
        <div class="result-card">
          <h3>Name Not Found</h3>
          <p class="result-message">
            We couldn't find that name. Please check your spelling and try again.
          </p>
        </div>
      `;
      return;
    }

    const displayName = guestNameInput.value.trim();

    const resultCard = document.createElement("div");
    resultCard.className = "result-card";

    const heading = document.createElement("h3");
    heading.textContent = `Welcome, ${displayName}!`;

    const message = document.createElement("p");
    message.className = "result-message";
    message.textContent = "Here are your assigned roles:";

    resultCard.appendChild(heading);
    resultCard.appendChild(message);

    assignedRoles.forEach(function (role) {
      const roleLabel = document.createElement("span");
      roleLabel.className = "result-role";
      roleLabel.textContent = role;

      resultCard.appendChild(roleLabel);
    });

    roleResult.appendChild(resultCard);
  });
}


// ========================================
// LIVE COUNTDOWN
// JANUARY 16, 2027 · 6:00 PM PHILIPPINE TIME
// ========================================

function updateCountdown() {
  const eventDate = new Date(
    "2027-01-16T18:00:00+08:00"
  ).getTime();

  const now = Date.now();
  const difference = eventDate - now;

  const countdown = document.getElementById("countdown");

  if (!countdown) return;

  if (difference <= 0) {
    countdown.innerHTML =
      '<p class="countdown-caption">The celebration has begun!</p>';

    return;
  }

  const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  );

  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  );

  const seconds = Math.floor(
    (difference / 1000) % 60
  );

  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");

  if (daysElement) {
    daysElement.textContent = String(days).padStart(2, "0");
  }

  if (hoursElement) {
    hoursElement.textContent = String(hours).padStart(2, "0");
  }

  if (minutesElement) {
    minutesElement.textContent = String(minutes).padStart(2, "0");
  }

  if (secondsElement) {
    secondsElement.textContent = String(seconds).padStart(2, "0");
  }
}

updateCountdown();

setInterval(updateCountdown, 1000);
