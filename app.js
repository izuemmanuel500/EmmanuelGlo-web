
/* ==========================================
   EMMANUEL GLOW WEB
   MERRY CHRISTMAS 2026
   CHRISTMAS EXPERIENCE ENGINE
========================================== */

const $ = (id) => document.getElementById(id);

const nameInput = $("visitorName");
const startButton = $("startButton");
const hero = $("hero");
const experience = $("experience");
const errorMessage = $("errorMessage");
const giftButton = $("giftButton");
const giftReveal = $("giftReveal");
const shareButton = $("shareButton");
const againButton = $("againButton");
const toast = $("toast");

let currentName = "";
let giftOpened = false;

/* CHRISTMAS DATA */

const verdicts = [
  {
    icon: "🏆",
    title: "VERY IMPORTANT GUEST",
    text: "Santa has confirmed that you deserve premium Christmas enjoyment. Your only responsibility is to enjoy yourself!"
  },
  {
    icon: "👑",
    title: "CHRISTMAS ROYALTY",
    text: "Your Christmas status is too high. Even Santa must greet you before entering your house!"
  },
  {
    icon: "🎅",
    title: "SANTA'S SPECIAL FRIEND",
    text: "You have been officially added to Santa's VIP list. Don't disappoint him this December!"
  },
  {
    icon: "💰",
    title: "FUTURE BILLIONAIRE",
    text: "Santa sees big things in your future. May your account balance receive a Christmas miracle!"
  },
  {
    icon: "😂",
    title: "PROFESSIONAL ENJOYER",
    text: "Your Christmas job is to eat, laugh, sleep and repeat. Santa says this is a full-time position!"
  },
  {
    icon: "❤️",
    title: "AMBASSADOR OF GOOD VIBES",
    text: "You have been appointed to spread happiness everywhere you go. Your salary is unlimited blessings!"
  },
  {
    icon: "✨",
    title: "SPECIAL CHRISTMAS LEGEND",
    text: "Santa checked your file twice. You are officially one of December's finest legends!"
  }
];

const identities = [
  {
    emoji: "🍗",
    title: "CHIEF CHICKEN PROTECTOR",
    text: "Your mission is to watch the chicken carefully. Nobody must take the biggest piece without your permission."
  },
  {
    emoji: "🍚",
    title: "MINISTER OF CHRISTMAS RICE",
    text: "You are responsible for making sure every plate is full. Your ministry does not tolerate small portions."
  },
  {
    emoji: "💸",
    title: "CHIEF MONEY REQUEST OFFICER",
    text: "Your December mission is to greet everybody with love and secretly check who is giving Christmas money."
  },
  {
    emoji: "🍖",
    title: "DIRECTOR OF MEAT DISTRIBUTION",
    text: "You have been trusted with the most important job. Make sure every visitor receives meat. Especially you!"
  },
  {
    emoji: "😴",
    title: "PROFESSIONAL CHRISTMAS SLEEPER",
    text: "Your duty is to sleep after eating. Meetings, assignments and stress are not permitted during Christmas."
  },
  {
    emoji: "🕺",
    title: "DECEMBER DANCE MINISTER",
    text: "You are expected to dance at every Christmas party, even when you don't know the song!"
  },
  {
    emoji: "📸",
    title: "CHIEF CHRISTMAS PHOTOGRAPHER",
    text: "Your duty is to take 200 pictures before eating. The food can wait. Your memories cannot!"
  },
  {
    emoji: "🎁",
    title: "CHAIRMAN OF GIFT COLLECTION",
    text: "You must collect gifts from everybody. Santa has advised you not to forget your own present."
  },
  {
    emoji: "😂",
    title: "OFFICIAL FAMILY COMEDIAN",
    text: "Your assignment is to make everybody laugh. Even the serious uncle must smile today."
  },
  {
    emoji: "🍹",
    title: "COMMISSIONER OF CHRISTMAS REFRESHMENTS",
    text: "You are in charge of drinks. No visitor must leave thirsty, and no bottle must escape your attention."
  }
];

const gifts = [
  {
    title: "A GIFT OF ABUNDANT BLESSINGS",
    text: "May your home never lack joy, your heart never lack peace and your hands never lack opportunities. May good news locate you!"
  },
  {
    title: "A GIFT OF FINANCIAL BREAKTHROUGHS",
    text: "May new opportunities open for you. May your hard work bring beautiful results and may your next chapter be full of progress."
  },
  {
    title: "A GIFT OF HAPPINESS",
    text: "May laughter fill your days, love surround your family and beautiful memories follow you wherever you go."
  },
  {
    title: "A GIFT OF GOOD HEALTH",
    text: "May you enjoy strength, peace of mind, renewed energy and many beautiful moments with the people you love."
  },
  {
    title: "A GIFT OF NEW BEGINNINGS",
    text: "May doors of opportunity open for you. May the coming days bring fresh ideas, success and wonderful surprises."
  },
  {
    title: "A GIFT OF UNEXPECTED GOOD NEWS",
    text: "May something wonderful happen when you least expect it. May your smile have many reasons to stay!"
  }
];

/* RANDOM SELECTION */

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

/* NAME VALIDATION */

function cleanName(value) {
  return value.trim().replace(/\s+/g, " ");
}

function validName(name) {
  return /^[\p{L}][\p{L}\p{M}\s'-]{0,23}$/u.test(name);
}

/* TOAST MESSAGE */

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

/* PERSONALISE EXPERIENCE */

function startChristmas(name) {
  currentName = cleanName(name);

  if (!currentName) {
    errorMessage.textContent = "Please enter your name first!";
    nameInput.focus();
    return;
  }

  if (!validName(currentName)) {
    errorMessage.textContent =
      "Please enter a valid name using letters only.";
    nameInput.focus();
    return;
  }

  errorMessage.textContent = "";

  $("greetingName").textContent =
    currentName.toLocaleUpperCase() + "!";

  const verdict = randomItem(verdicts);
  $("verdictIcon").textContent = verdict.icon;
  $("verdictTitle").textContent = verdict.title;
  $("verdictText").textContent =
    currentName + ", " + verdict.text;

  const identity = randomItem(identities);
  $("identityEmoji").textContent = identity.emoji;
  $("identityTitle").textContent = identity.title;
  $("identityText").textContent =
    currentName + ", " + identity.text;

  giftOpened = false;
  giftReveal.classList.add("hidden");
  giftButton.classList.remove("hidden");
  giftButton.innerHTML =
    "<span>🎁</span> OPEN MY CHRISTMAS GIFT";

  hero.classList.add("hidden");
  experience.classList.remove("hidden");

  history.replaceState(
    null,
    "",
    window.location.pathname + window.location.hash
  );

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

/* START BUTTON */

startButton.addEventListener("click", () => {
  startChristmas(nameInput.value);
});

nameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    startChristmas(nameInput.value);
  }
});

nameInput.addEventListener("input", () => {
  errorMessage.textContent = "";
});

/* OPEN CHRISTMAS GIFT */

giftButton.addEventListener("click", () => {
  if (giftOpened) return;

  const gift = randomItem(gifts);

  $("giftTitle").textContent = gift.title;
  $("giftText").textContent =
    "Dear " + currentName + ", " + gift.text;

  giftOpened = true;

  giftButton.classList.add("hidden");
  giftReveal.classList.remove("hidden");

  giftReveal.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});

/* SHARE CHRISTMAS EXPERIENCE */

shareButton.addEventListener("click", async () => {
  const baseURL =
    window.location.origin + window.location.pathname;

  const personalLink =
    baseURL + "?name=" + encodeURIComponent(currentName);

  const message =
    "🎄 MERRY CHRISTMAS 2026! 🎅\n\n" +
    currentName + " has received a special Christmas surprise!\n\n" +
    Discover your own Christmas identity, see what Santa thinks about you and open your Christmas gift! 😂🎁\n\n" +
    "Try it here:\n" + personalLink + "\n\n" +
    "Powered by Emmanuel Glow Web ✨";

  if (navigator.share) {
    try {
      await navigator.share({
        title: "Merry Christmas 2026!",
        text: message
      });
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }

  const whatsappURL =
    "https://wa.me/?text=" + encodeURIComponent(message);

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});

/* TRY ANOTHER NAME */

againButton.addEventListener("click", () => {
  experience.classList.add("hidden");
  hero.classList.remove("hidden");

  nameInput.value = "";
  errorMessage.textContent = "";

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  setTimeout(() => nameInput.focus(), 400);
});

/* SNOW ANIMATION */

function createSnow() {
  const snowLayer = $("snowLayer");
  const snowSymbols = ["❄", "❅", "•"];

  for (let i = 0; i < 38; i++) {
    const snow = document.createElement("span");

    snow.className = "snowflake";
    snow.textContent = randomItem(snowSymbols);

    snow.style.left = Math.random() * 100 + "%";
    snow.style.fontSize = (8 + Math.random() * 13) + "px";
    snow.style.animationDuration = (7 + Math.random() * 12) + "s";
    snow.style.animationDelay = (-Math.random() * 18) + "s";

    snowLayer.appendChild(snow);
  }
}

/* PERSONAL LINK SUPPORT */

function loadPersonalName() {
  const params = new URLSearchParams(window.location.search);
  const sharedName = params.get("name");

  if (sharedName) {
    nameInput.value = sharedName;

    startChristmas(sharedName);
  }
}

/* INITIALISE WEBSITE */

createSnow();
loadPersonalName();

console.log(
  "🎄 Emmanuel Glow Web Christmas Experience 2026 is ready!"
);
