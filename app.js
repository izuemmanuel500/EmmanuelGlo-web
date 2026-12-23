
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // GLOW CHRISTMAS EXPERIENCE
    // FULL REPAIRED APP.JS
    // ==========================================

    const $ = (id) => document.getElementById(id);

    // ==========================================
    // AUTOMATIC CHRISTMAS MUSIC
    // ==========================================

    const christmasMusic = $("christmasMusic");
    let musicStarted = false;

    async function startAutomaticMusic() {
        if (!christmasMusic || musicStarted) return;

        try {
            await christmasMusic.play();
            musicStarted = true;
        } catch (error) {
            console.log("Music will start after visitor interaction.");
        }
    }

    // Try playing as soon as the website loads.
    startAutomaticMusic();

    // If the browser blocks autoplay, try again after interaction.
    ["pointerdown", "keydown", "touchstart", "click"].forEach(eventName => {
        document.addEventListener(eventName, startAutomaticMusic, {
            once: true
        });
    });

    // ==========================================
    // PAGE ELEMENTS
    // ==========================================

    const nameInput = $("visitorName");
    const startButton = $("startButton");
    const heroSection = $("heroSection");
    const experienceSection = $("experienceSection");

    const greeting = $("personalGreeting");
    const verdictText = $("santaVerdict");
    const identityText = $("christmasIdentity");
    const giftText = $("giftMessage");

    const giftButton = $("giftButton");
    const shareButton = $("shareButton");
    const tryAgainButton = $("tryAgainButton");

    const errorMessage = $("errorMessage");

    let currentName = "";
    let giftOpened = false;

    // ==========================================
    // SANTA'S CHRISTMAS VERDICTS
    // ==========================================

    const verdicts = [
        "Santa checked your account. Apparently, you have been naughty... but your smile saved you! 😂",
        "Santa says you deserve a gift, but he is still investigating your spending habits. 🤣",
        "You have been selected for unlimited happiness, but Santa cannot guarantee unlimited money. 😂",
        "Santa said you should stop disturbing people and start enjoying Christmas! 🎅",
        "Your Christmas behaviour has been reviewed. Santa has decided to forgive you... this time! 😂",
        "Santa checked your file and discovered that you are too special to be ordinary. 🎁",
        "Santa says your blessings are on the way. Please stop checking your bank app every five minutes! 🤣"
    ];

    // ==========================================
    // CHRISTMAS IDENTITIES
    // ==========================================

    const identities = [
        "The Christmas Food Inspector 🍗",
        "Chief December Enjoyment Officer 🎉",
        "The Family Christmas Superstar 🌟",
        "The Christmas Rice Ambassador 🍚",
        "The December Billionaire in Dreams 💰",
        "The Christmas Dance Commander 💃",
        "The Unofficial Santa's Assistant 🎅",
        "The Christmas Chicken Protector 🍗",
        "The December Happiness Minister 😂",
        "The Chief Gift Collector 🎁"
    ];

    // ==========================================
    // CHRISTMAS GIFTS
    // ==========================================

    const gifts = [
        "Your gift is unlimited happiness, good health and unexpected blessings! 🎁",
        "Santa has gifted you a pocket full of money and a heart full of joy! 💰",
        "Your Christmas gift is peace, progress and beautiful opportunities! 🌟",
        "Santa says your next chapter will be filled with amazing surprises! 🎄",
        "Your gift is laughter, love, success and plenty of Christmas chicken! 😂🍗",
        "May your days be brighter, your worries lighter and your blessings bigger! ❤️"
    ];

    // ==========================================
    // RANDOM ITEM PICKER
    // ==========================================

    function randomItem(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    // ==========================================
    // START CHRISTMAS EXPERIENCE
    // ==========================================

    function startChristmas(name) {

        const cleanName = name.trim();

        if (!cleanName) {
            if (errorMessage) {
                errorMessage.textContent = "Please enter your name first.";
            }
            return;
        }

        if (errorMessage) {
            errorMessage.textContent = "";
        }

        currentName = cleanName;
        giftOpened = false;

        startAutomaticMusic();

        if (greeting) {
            greeting.textContent = "MERRY CHRISTMAS, " + currentName.toUpperCase() + "! 🎄";
        }

        if (verdictText) {
            verdictText.textContent = randomItem(verdicts);
        }

        if (identityText) {
            identityText.textContent = randomItem(identities);
        }

        if (giftText) {
            giftText.textContent = "Your Christmas surprise is waiting...";
        }

        if (giftButton) {
            giftButton.textContent = "OPEN MY CHRISTMAS GIFT 🎁";
            giftButton.disabled = false;
        }

        if (heroSection) {
            heroSection.style.display = "none";
        }

        if (experienceSection) {
            experienceSection.style.display = "block";
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        // Update the link so visitors can share their personalised experience.
        try {
            const newUrl = new URL(window.location.href);
            newUrl.searchParams.set("name", currentName);
            window.history.replaceState({}, "", newUrl);
        } catch (error) {
            console.log("Could not update the page URL.");
        }
    }

    // ==========================================
    // START BUTTON
    // ==========================================

    if (startButton) {
        startButton.addEventListener("click", function () {
            startChristmas(nameInput ? nameInput.value : "");
        });
    }

    if (nameInput) {
        nameInput.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                startChristmas(nameInput.value);
            }
        });
    }

    // ==========================================
    // OPEN CHRISTMAS GIFT
    // ==========================================

    if (giftButton) {
        giftButton.addEventListener("click", function () {

            if (giftOpened) return;

            giftOpened = true;

            if (giftText) {
                giftText.textContent = randomItem(gifts);
            }

            giftButton.textContent = "GIFT OPENED ❤️";
            giftButton.disabled = true;
        });
    }

    // ==========================================
    // SHARE CHRISTMAS EXPERIENCE
    // ==========================================

    if (shareButton) {
        shareButton.addEventListener("click", async function () {

            const shareUrl = new URL(window.location.href);
            shareUrl.searchParams.set("name", currentName);

            const message =
                "Merry Christmas! 🎄😂\n\n" +
                "I just discovered my Christmas identity!\n\n" +
                "Visit this website, enter your name, discover what Santa thinks about you and open your Christmas gift! 🎁\n\n" +
                shareUrl.toString();

            if (navigator.share) {
                try {
                    await navigator.share({
                        title: "My Christmas Experience 🎄",
                        text: message,
                        url: shareUrl.toString()
                    });
                } catch (error) {
                    console.log("Sharing cancelled.");
                }
            } else {
                const whatsappUrl =
                    "https://wa.me/?text=" + encodeURIComponent(message);

                window.open(whatsappUrl, "_blank");
            }
        });
    }

    // ==========================================
    // TRY ANOTHER NAME
    // ==========================================

    if (tryAgainButton) {
        tryAgainButton.addEventListener("click", function () {

            if (experienceSection) {
                experienceSection.style.display = "none";
            }

            if (heroSection) {
                heroSection.style.display = "block";
            }

            if (nameInput) {
                nameInput.value = "";
                nameInput.focus();
            }

            if (errorMessage) {
                errorMessage.textContent = "";
            }

            currentName = "";
            giftOpened = false;

            try {
                const newUrl = new URL(window.location.href);
                newUrl.searchParams.delete("name");
                window.history.replaceState({}, "", newUrl);
            } catch (error) {
                console.log("Could not reset the page URL.");
            }

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // ==========================================
    // SNOWFALL EFFECT
    // ==========================================

    const snowContainer = $("snow");

    if (snowContainer) {

        for (let i = 0; i < 45; i++) {

            const snowflake = document.createElement("span");

            snowflake.textContent = "❄";
            snowflake.style.position = "absolute";
            snowflake.style.left = Math.random() * 100 + "%";
            snowflake.style.top = Math.random() * -100 + "vh";
            snowflake.style.opacity = Math.random() * 0.7 + 0.2;
            snowflake.style.fontSize =
                Math.random() * 12 + 8 + "px";
            snowflake.style.animation =
                "snowfall " + (Math.random() * 8 + 5) + "s linear infinite";
            snowflake.style.animationDelay =
                Math.random() * 8 + "s";
            snowflake.style.pointerEvents = "none";

            snowContainer.appendChild(snowflake);
        }
    }

    // ==========================================
    // OPEN PERSONALIZED LINK
    // ==========================================

    const urlParams = new URLSearchParams(window.location.search);
    const savedName = urlParams.get("name");

    if (savedName && savedName.trim()) {
        startChristmas(savedName);
    }

});
