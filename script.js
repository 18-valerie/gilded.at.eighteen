```javascript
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
// Ignores uppercase, lowercase, and extra spaces
// ========================================

function normalizeName(name) {
  return name
    .normalize("NFKC")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}


// ========================================
// GUEST NAME SEARCH
// ========================================

const roleForm = document.getElementById("roleForm");
const guestNameInput = document.getElementById("guestName");
const roleResult = document.getElementById("roleResult");

if (roleForm && guestNameInput && roleResult) {
  roleForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const enteredName = normalizeName(guestNameInput.value);

    roleResult.innerHTML = "";

    if (!enteredName) {
      showMessage(
        "Enter Your Name",
        "Please enter your full name to check your assigned role."
      );
      return;
    }

    const assignedRoles = guests[enteredName];

    if (!assignedRoles) {
      showMessage(
        "Name Not Found",
        "We couldn't find your name on the guest list. Please check your spelling and try again."
      );
      return;
    }

    const resultCard = document.createElement("div");
    resultCard.className = "result-card";

    const heading = document.createElement("h3");
    heading.textContent = `Welcome, ${guestNameInput.value.trim()}!`;

    const message = document.createElement("p");
    message.className = "result-message";
    message.textContent = "You have been assigned to:";

    resultCard.appendChild(heading);
    resultCard.appendChild(message);

    assignedRoles.forEach(function(role) {
      const roleLabel = document.createElement("span");
      roleLabel.className = "result-role";
      roleLabel.textContent = role;
      resultCard.appendChild(roleLabel);
    });

    roleResult.appendChild(resultCard);
  });
}

function showMessage(title, messageText) {
  const card = document.createElement("div");
  card.className = "result-card";

  const heading = document.createElement("h3");
  heading.textContent = title;

  const message = document.createElement("p");
  message.className = "result-message";
  message.textContent = messageText;

  card.appendChild(heading);
  card.appendChild(message);

  roleResult.appendChild(card);
}


// ========================================
// LIVE COUNTDOWN
// January 16, 2027 · 6:00 PM Philippine Time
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

  const elements = {
    days: days,
    hours: hours,
    minutes: minutes,
    seconds: seconds
  };

  Object.entries(elements).forEach(function([id, value]) {
    const element = document.getElementById(id);

    if (element) {
      element.textContent = String(value).padStart(2, "0");
    }
  });
}

updateCountdown();
setInterval(updateCountdown, 1000);


// ========================================
// CUSTOM HERO BACKGROUND IMAGE
// ========================================

const backgroundUpload = document.getElementById("backgroundUpload");
const removeBackground = document.getElementById("removeBackground");
const hero = document.querySelector(".hero");

let currentBackgroundURL = null;

if (backgroundUpload && hero) {
  backgroundUpload.addEventListener("change", function() {
    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please choose a valid image.");
      this.value = "";
      return;
    }

    if (currentBackgroundURL) {
      URL.revokeObjectURL(currentBackgroundURL);
    }

    currentBackgroundURL = URL.createObjectURL(file);

    hero.style.backgroundImage =
      `linear-gradient(rgba(255,252,246,0.35), rgba(255,252,246,0.35)), url("${currentBackgroundURL}")`;

    hero.style.backgroundSize = "cover";
    hero.style.backgroundPosition = "center";
    hero.style.backgroundRepeat = "no-repeat";

    if (removeBackground) {
      removeBackground.hidden = false;
    }
  });
}

if (removeBackground && hero) {
  removeBackground.addEventListener("click", function() {
    hero.style.removeProperty("background-image");
    hero.style.removeProperty("background-size");
    hero.style.removeProperty("background-position");
    hero.style.removeProperty("background-repeat");

    if (currentBackgroundURL) {
      URL.revokeObjectURL(currentBackgroundURL);
      currentBackgroundURL = null;
    }

    if (backgroundUpload) {
      backgroundUpload.value = "";
    }

    removeBackground.hidden = true;
  });
}


// ========================================
// PHOTO GALLERY PREVIEW
// ========================================

const photoUpload = document.getElementById("photoUpload");
const photoPreview = document.getElementById("photoPreview");

if (photoUpload && photoPreview) {
  const galleryURLs = [];

  photoUpload.addEventListener("change", function() {
    galleryURLs.forEach(function(url) {
      URL.revokeObjectURL(url);
    });

    galleryURLs.length = 0;
    photoPreview.innerHTML = "";

    Array.from(this.files).forEach(function(file) {
      if (!file.type.startsWith("image/")) return;

      const imageURL = URL.createObjectURL(file);
      galleryURLs.push(imageURL);

      const image = document.createElement("img");

      image.src = imageURL;
      image.alt = "Uploaded celebration photo";
      image.style.maxWidth = "100%";
      image.style.height = "auto";

      photoPreview.appendChild(image);
    });
  });
}
```
