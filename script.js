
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

// NORMALIZE NAMES
function normalizeName(name) {
  return String(name)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[.,]/g, "")
    .replace(/\s+/g, " ");
}

document.addEventListener("DOMContentLoaded", function () {

  // GUEST ROLE CHECKER
  const roleForm = document.getElementById("roleForm");
  const guestName = document.getElementById("guestName");
  const roleResult = document.getElementById("roleResult");

  if (roleForm && guestName && roleResult) {

    roleForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const enteredName = normalizeName(guestName.value);

      roleResult.replaceChildren();

      if (!enteredName) {
        showMessage("Please enter your full name.");
        return;
      }

      const matchedName = Object.keys(guests).find(function (name) {
        return normalizeName(name) === enteredName;
      });

      if (!matchedName) {
        showMessage(
          "We couldn't find your name. Please check the spelling and try again."
        );
        return;
      }

      const card = document.createElement("div");
      card.className = "result-card";

      const heading = document.createElement("h3");
      heading.textContent = "You're on the list!";

      const description = document.createElement("p");
      description.textContent = "Your assigned role(s):";

      const list = document.createElement("ul");

      guests[matchedName].forEach(function (role) {
        const item = document.createElement("li");
        item.textContent = role;
        list.appendChild(item);
      });

      card.appendChild(heading);
      card.appendChild(description);
      card.appendChild(list);

      roleResult.appendChild(card);
    });

    function showMessage(message) {
      const element = document.createElement("div");
      element.className = "not-found";
      element.textContent = message;
      roleResult.appendChild(element);
    }

  } else {
    console.warn("Guest checker elements are missing from the HTML.");
  }

  // COUNTDOWN
  const eventTime = new Date("2027-01-16T18:00:00+08:00").getTime();

  const days = document.getElementById("days");
  const hours = document.getElementById("hours");
  const minutes = document.getElementById("minutes");
  const seconds = document.getElementById("seconds");

  function updateCountdown() {
    if (!days || !hours || !minutes || !seconds) return;

    let remaining = Math.max(0, eventTime - Date.now());

    const d = Math.floor(remaining / 86400000);
    remaining %= 86400000;

    const h = Math.floor(remaining / 3600000);
    remaining %= 3600000;

    const m = Math.floor(remaining / 60000);
    const s = Math.floor((remaining % 60000) / 1000);

    days.textContent = String(d).padStart(2, "0");
    hours.textContent = String(h).padStart(2, "0");
    minutes.textContent = String(m).padStart(2, "0");
    seconds.textContent = String(s).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

});
