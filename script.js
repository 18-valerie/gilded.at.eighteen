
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

document.addEventListener("DOMContentLoaded", function () {
  const roleForm = document.getElementById("roleForm");
  const guestNameInput = document.getElementById("guestName");
  const roleResult = document.getElementById("roleResult");

  if (roleForm && guestNameInput && roleResult) {
    roleForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const enteredName = normalizeName(guestNameInput.value);

      roleResult.replaceChildren();

      if (!enteredName) {
        showRoleError("Please enter your full name.");
        return;
      }

      const assignedRoles = guests[enteredName];

      if (!assignedRoles) {
        showRoleError(
          "We couldn't find your name. Please check the spelling and try again."
        );
        return;
      }

      const card = document.createElement("div");
      card.className = "result-card";

      const heading = document.createElement("h3");
      heading.textContent = "Your Special Role";

      const message = document.createElement("p");
      message.className = "result-message";
      message.textContent = "We're happy to have you as part of this celebration.";

      card.appendChild(heading);

      assignedRoles.forEach(function (role) {
        const roleLabel = document.createElement("span");
        roleLabel.className = "result-role";
        roleLabel.textContent = role;
        card.appendChild(roleLabel);
      });

      card.appendChild(message);
      roleResult.appendChild(card);
    });
  }

  function showRoleError(message) {
    const error = document.createElement("div");
    error.className = "result-error";
    error.textContent = message;
    roleResult.appendChild(error);
  }


  // ========================================
  // COUNTDOWN — JANUARY 16, 2027
  // PHILIPPINE TIME (UTC+8)
  // ========================================

  const eventDate = new Date("2027-01-16T18:00:00+08:00").getTime();

  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const countdownMessage = document.getElementById("countdown-message");

  if (
    !daysEl ||
    !hoursEl ||
    !minutesEl ||
    !secondsEl
  ) {
    return;
  }

  let countdownInterval = null;

  function updateCountdown() {
    const now = Date.now();
    const distance = eventDate - now;

    if (distance <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";

      if (countdownMessage) {
        countdownMessage.textContent =
          "The celebration has begun. Enjoy the evening!";
      }

      if (countdownInterval !== null) {
        clearInterval(countdownInterval);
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

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");

    if (countdownMessage) {
      countdownMessage.textContent =
        "A beautiful evening is on its way.";
    }
  }

  // Show the correct numbers immediately.
  updateCountdown();

  // Refresh every second.
  countdownInterval = setInterval(updateCountdown, 1000);
});
