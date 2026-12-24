}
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

const form = document.getElementById("roleForm");
const nameInput = document.getElementById("guestName");
const result = document.getElementById("roleResult");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = nameInput.value
    .trim()
    .toLocaleLowerCase();

  result.hidden = false;
  result.classList.remove("error");
  result.replaceChildren();

  if (!name) {
    showError("Please enter your name.");
    return;
  }

  const roles = guests[name];

  if (!roles) {
    showError(
      "We couldn't find your name. Please check your spelling or contact the organizer."
    );
    return;
  }

  const label = document.createElement("div");
  label.className = "result-label";
  label.textContent =
    roles.length > 1
      ? "YOUR ASSIGNED ROLES"
      : "YOUR ASSIGNED ROLE";

  result.appendChild(label);

  roles.forEach(function(role) {
    const heading = document.createElement("h3");
    heading.textContent = role;
    result.appendChild(heading);
  });

  const message = document.createElement("p");
  message.textContent =
    "We're excited to have you as part of this special celebration!";

  result.appendChild(message);
});

function showError(message) {
  result.classList.add("error");

  const heading = document.createElement("h3");
  heading.textContent = "Name not found";

  const paragraph = document.createElement("p");
  paragraph.textContent = message;

  result.append(heading, paragraph);
}
