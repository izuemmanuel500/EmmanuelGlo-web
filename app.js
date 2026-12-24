document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // EMMANUEL GLOW WEB
    // CHRISTMAS EXPERIENCE 2026
    // SANTA GIFT DELIVERY SYSTEM
    // ==========================================

    const $ = (id) => document.getElementById(id);

    const hero = $("hero");
    const experience = $("experience");
    const nameInput = $("visitorName");
    const startButton = $("startButton");
    const errorMessage = $("errorMessage");

    const greetingName = $("greetingName");

    const verdictIcon = $("verdictIcon");
    const verdictTitle = $("verdictTitle");
    const verdictText = $("verdictText");

    const identityEmoji = $("identityEmoji");
    const identityTitle = $("identityTitle");
    const identityText = $("identityText");

    const giftButton = $("giftButton");
    const giftReveal = $("giftReveal");
    const giftTitle = $("giftTitle");
    const giftText = $("giftText");

    const shareButton = $("shareButton");
    const againButton = $("againButton");
    const toast = $("toast");

    // SANTA ELEMENTS

    const santaStatus = $("santaStatus");
    const santaGiftArrival = $("santaGiftArrival");
    const santaPresentPile = $("santaPresentPile");
    const giftDeliveryMessage = $("giftDeliveryMessage");
    const santaThankYou = $("santaThankYou");

    const giftChoices = document.querySelectorAll(".gift-choice");

    let currentName = "";
    let giftOpened = false;
    let deliveryInProgress = false;

    // ==========================================
    // CHRISTMAS MUSIC
    // ==========================================

    const christmasMusic = $("christmasMusic");
    let musicStarted = false;

    async function startChristmasMusic() {
        if (!christmasMusic || musicStarted) return;

        try {
            await christmasMusic.play();
            musicStarted = true;
        } catch (error) {
            console.log("Music will start after interaction.");
        }
    }

    startChristmasMusic();

    ["pointerdown", "keydown", "touchstart", "click"].forEach(eventName => {
        document.addEventListener(eventName, startChristmasMusic, {
            once: true
        });
    });

    // ==========================================
    // SANTA'S VERDICTS
    // ==========================================

    const verdicts = [
        {
            icon: "🏆",
            title: "VERY IMPORTANT GUEST",
            text: "Santa checked your account. Apparently, you have been naughty... but your smile saved you! 😂"
        },
        {
            icon: "😂",
            title: "CHRISTMAS TROUBLEMAKER",
            text: "Santa says you deserve a gift, but he is still investigating your December activities!"
        },
        {
            icon: "🎁",
            title: "CERTIFIED BLESSING RECEIVER",
            text: "You have been selected for unlimited happiness. Santa cannot guarantee unlimited money, though! 🤣"
        },
        {
            icon: "🎅",
            title: "SANTA'S SPECIAL FRIEND",
            text: "Santa says you should stop disturbing people and start enjoying Christmas!"
        },
        {
            icon: "⭐",
            title: "CHRISTMAS SUPERSTAR",
            text: "Your Christmas behaviour has been reviewed. Santa has officially approved you!"
        },
        {
            icon: "💰",
            title: "DECEMBER BILLIONAIRE",
            text: "Santa believes great things are coming. Please check your bank account responsibly! 😂"
        },
        {
            icon: "❤️",
            title: "NORTH POLE VIP",
            text: "Santa checked your file and discovered that you are too special to be ordinary!"
        }
    ];

    // ==========================================
    // CHRISTMAS IDENTITIES
    // ==========================================

    const identities = [
        {
            emoji: "🍗",
            title: "CHIEF CHICKEN PROTECTOR",
            text: "Your Christmas duty is to protect the chicken from hungry family members!"
        },
        {
            emoji: "🍚",
            title: "CHRISTMAS RICE AMBASSADOR",
            text: "You have officially been appointed to inspect every pot of Christmas rice."
        },
        {
            emoji: "💃",
            title: "DECEMBER DANCE COMMANDER",
            text: "When the music starts, everybody must clear the dance floor!"
        },
        {
            emoji: "💰",
            title: "DECEMBER BILLIONAIRE",
            text: "Your dreams are expensive, but your Christmas enjoyment is unlimited!"
        },
        {
            emoji: "🎁",
            title: "CHIEF GIFT COLLECTOR",
            text: "Your Christmas mission is simple: receive gifts and appreciate everybody!"
        },
        {
            emoji: "😂",
            title: "CHRISTMAS COMEDY MINISTER",
            text: "Your official responsibility is to make everybody laugh this Christmas."
        },
        {
            emoji: "🎅",
            title: "SANTA'S UNOFFICIAL ASSISTANT",
            text: "Santa needs your help delivering happiness across the world!"
        },
        {
            emoji: "🌟",
            title: "FAMILY CHRISTMAS SUPERSTAR",
            text: "Without you, the family Christmas celebration would not be complete!"
        },
        {
            emoji: "🍖",
            title: "CHRISTMAS FOOD INSPECTOR",
            text: "You must personally confirm that every Christmas meal tastes amazing!"
        },
        {
            emoji: "🥳",
            title: "CHIEF DECEMBER ENJOYMENT OFFICER",
            text: "Your job is to enjoy Christmas and spread happiness everywhere!"
        }
    ];

    // ==========================================
    // CHRISTMAS GIFTS
    // ==========================================

    const gifts = [
        {
            title: "A GIFT OF HAPPINESS ❤️",
            text: "May your life be filled with happiness, good health, peace and unexpected blessings!"
        },
        {
            title: "A GIFT OF PROSPERITY 💰",
            text: "May new opportunities, financial progress and success locate you in the coming year!"
        },
        {
            title: "A GIFT OF LOVE ❤️",
            text: "May your home be filled with love, your heart with peace and your days with beautiful memories!"
        },
        {
            title: "A GIFT OF SUCCESS 🌟",
            text: "May every good dream you have become a beautiful reality. Your best days are still ahead!"
        },
        {
            title: "A GIFT OF BLESSINGS 🎁",
            text: "May doors of opportunities open for you. May your efforts bring wonderful results!"
        },
        {
            title: "A GIFT OF JOY 🎄",
            text: "May you have countless reasons to smile, celebrate and be grateful this Christmas!"
        }
    ];

    // ==========================================
    // RANDOM SELECTION
    // ==========================================

    function randomItem(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    // ==========================================
    // TOAST MESSAGE
    // ==========================================

    let toastTimer;

    function showToast(message) {
        if (!toast) return;

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);
    }

    // ==========================================
    // LOCAL GIFT COLLECTION
    // ==========================================

    const STORAGE_KEY = "emmanuelGlowSantaGifts2026";

    let santaGifts = [];

    function loadSantaGifts() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (saved) {
                const parsed = JSON.parse(saved);

                if (Array.isArray(parsed)) {
                    santaGifts = parsed;
                }
            }
        } catch (error) {
            console.log("Saved gifts could not be loaded.");
            santaGifts = [];
        }
    }

    function saveSantaGifts() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(santaGifts)
            );
        } catch (error) {
            console.log("Gift storage is unavailable.");
        }
    }

    // ==========================================
    // DISPLAY GIFT BOXES BESIDE SANTA
    // ==========================================

    function renderSantaGifts() {

        if (!santaPresentPile) return;

        santaPresentPile.replaceChildren();

        if (santaGifts.length === 0) {
            const emptyMessage = document.createElement("p");

            emptyMessage.className = "empty-gift-message";
            emptyMessage.textContent =
                "No gifts yet. Be the first to surprise Santa! 🎁";

            santaPresentPile.appendChild(emptyMessage);
            return;
        }

        santaGifts.forEach(function (gift) {

            const box = document.createElement("div");

            box.className = "gift-box " + gift.color;

            const emoji = document.createElement("span");
            emoji.className = "gift-box-emoji";
            emoji.textContent = gift.emoji;

            const sender = document.createElement("span");
            sender.className = "gift-box-name";
            sender.textContent = gift.name.toUpperCase();

            box.appendChild(emoji);
            box.appendChild(sender);

            santaPresentPile.appendChild(box);
        });
    }

    loadSantaGifts();
    renderSantaGifts();

    // ==========================================
    // SEND A GIFT TO SANTA
    // ==========================================

    function sendGiftToSanta(choice) {

        if (!currentName) {
            showToast("Please enter your name first.");
            return;
        }

        if (deliveryInProgress) {
            showToast("Please wait for the current gift to arrive.");
            return;
        }

        const giftName = choice.dataset.gift || "Christmas Gift";
        const giftEmoji = choice.dataset.giftEmoji || "🎁";
        const giftColor = choice.dataset.giftColor || "gold";

        deliveryInProgress = true;

        if (santaStatus) {
            santaStatus.textContent =
                "A special gift is arriving from " + currentName + "! 🎁";
        }

        if (giftDeliveryMessage) {
            giftDeliveryMessage.textContent =
                "Sending your " + giftName + " to Santa...";
        }

        if (santaThankYou) {
            santaThankYou.textContent =
                "🎅 Santa is waiting for your beautiful gift...";
        }

        if (santaGiftArrival) {

            santaGiftArrival.textContent = giftEmoji;

            santaGiftArrival.classList.remove("delivering");

            void santaGiftArrival.offsetWidth;

            santaGiftArrival.classList.add("delivering");
        }

        choice.disabled = true;

        setTimeout(function () {

            const newGift = {
                name: currentName,
                gift: giftName,
                emoji: giftEmoji,
                color: giftColor,
                date: new Date().toISOString()
            };

            santaGifts.push(newGift);

            saveSantaGifts();
            renderSantaGifts();

            if (santaStatus) {
                santaStatus.textContent =
                    "Santa has received a gift from " +
                    currentName + "! ❤️";
            }

            if (giftDeliveryMessage) {
                giftDeliveryMessage.textContent =
                    giftName + " delivered successfully! 🎁";
            }

            if (santaThankYou) {
                santaThankYou.textContent =
                    "🎅 Thank you, " + currentName +
                    "! Thank you for the lovely gift! ❤️";
            }

            if (santaGiftArrival) {
                santaGiftArrival.classList.remove("delivering");
            }

            deliveryInProgress = false;

            choice.disabled = false;

            showToast(
                "Santa received your gift, " + currentName + "! 🎅"
            );

        }, 1400);
    }

    giftChoices.forEach(function (choice) {
        choice.addEventListener("click", function () {
            sendGiftToSanta(choice);
        });
    });

        // ==========================================
    // START CHRISTMAS EXPERIENCE
    // ==========================================

    function startChristmas(name) {

        const cleanName = name.trim();

        if (!cleanName) {
            if (errorMessage) {
                errorMessage.textContent =
                    "Please enter your name first. 🎄";
            }

            if (nameInput) nameInput.focus();
            return;
        }

        if (errorMessage) {
            errorMessage.textContent = "";
        }

        currentName = cleanName;
        giftOpened = false;

        startChristmasMusic();

        if (greetingName) {
            greetingName.textContent =
                cleanName.toUpperCase() + "!";
        }

        const verdict = randomItem(verdicts);

        if (verdictIcon) verdictIcon.textContent = verdict.icon;
        if (verdictTitle) verdictTitle.textContent = verdict.title;
        if (verdictText) verdictText.textContent = verdict.text;

        const identity = randomItem(identities);

        if (identityEmoji) identityEmoji.textContent = identity.emoji;
        if (identityTitle) identityTitle.textContent = identity.title;
        if (identityText) identityText.textContent = identity.text;

        if (giftReveal) {
            giftReveal.classList.add("hidden");
        }

        if (giftButton) {
            giftButton.disabled = false;
            giftButton.innerHTML =
                "<span>🎁</span> OPEN MY CHRISTMAS GIFT";
        }

        if (santaStatus) {
            santaStatus.textContent =
                "Welcome, " + currentName + "! Santa is ready. ❤️";
        }

        if (santaThankYou) {
            santaThankYou.textContent =
                "🎅 Santa is ready to receive your gift!";
        }

        if (giftDeliveryMessage) {
            giftDeliveryMessage.textContent =
                "Choose a gift to send to Santa.";
        }

        renderSantaGifts();

        if (hero) hero.classList.add("hidden");
        if (experience) experience.classList.remove("hidden");

        try {
            const url = new URL(window.location.href);
            url.searchParams.set("name", cleanName);
            window.history.replaceState({}, "", url);
        } catch (error) {
            console.log("URL update unavailable.");
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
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

            const gift = randomItem(gifts);

            if (giftTitle) {
                giftTitle.textContent = gift.title;
            }

            if (giftText) {
                giftText.textContent = gift.text;
            }

            if (giftReveal) {
                giftReveal.classList.remove("hidden");
            }

            giftButton.disabled = true;

            giftButton.innerHTML =
                "<span>❤️</span> GIFT OPENED";

            showToast("Your Christmas gift has been opened! 🎁");
        });
    }

    // ==========================================
    // SHARE CHRISTMAS EXPERIENCE
    // ==========================================

    if (shareButton) {
        shareButton.addEventListener("click", async function () {

            const shareUrl = new URL(window.location.href);

            if (currentName) {
                shareUrl.searchParams.set("name", currentName);
            }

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
                    if (error.name !== "AbortError") {
                        showToast("Unable to share. Try again.");
                    }
                }
            } else {

                const whatsappUrl =
                    "https://wa.me/?text=" +
                    encodeURIComponent(message);

                window.open(whatsappUrl, "_blank");
            }
        });
    }

    // ==========================================
    // TRY ANOTHER NAME
    // ==========================================

    if (againButton) {
        againButton.addEventListener("click", function () {

            if (experience) {
                experience.classList.add("hidden");
            }

            if (hero) {
                hero.classList.remove("hidden");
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

            if (giftReveal) {
                giftReveal.classList.add("hidden");
            }

            if (giftButton) {
                giftButton.disabled = false;
                giftButton.innerHTML =
                    "<span>🎁</span> OPEN MY CHRISTMAS GIFT";
            }

            if (santaGiftArrival) {
                santaGiftArrival.classList.remove("delivering");
            }

            if (santaStatus) {
                santaStatus.textContent =
                    "Waiting for your visit ❤️";
            }

            if (santaThankYou) {
                santaThankYou.textContent =
                    "🎅 Santa is ready to receive your gift!";
            }

            if (giftDeliveryMessage) {
                giftDeliveryMessage.textContent =
                    "Choose a gift to send to Santa.";
            }

            // Keep all previously delivered gifts.
            renderSantaGifts();

            try {
                const url = new URL(window.location.href);
                url.searchParams.delete("name");
                window.history.replaceState({}, "", url);
            } catch (error) {
                console.log("URL reset unavailable.");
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

    const snowLayer = $("snowLayer");

    if (snowLayer && !snowLayer.children.length) {

        for (let i = 0; i < 45; i++) {

            const snowflake = document.createElement("span");

            snowflake.textContent = "❄";
            snowflake.className = "snowflake";

            snowflake.style.left =
                Math.random() * 100 + "%";

            snowflake.style.animationDuration =
                (Math.random() * 8 + 6) + "s";

            snowflake.style.animationDelay =
                Math.random() * 8 + "s";

            snowflake.style.fontSize =
                (Math.random() * 12 + 8) + "px";

            snowLayer.appendChild(snowflake);
        }
    }

    // ==========================================
    // OPEN PERSONALISED SHARED LINK
    // ==========================================

    const urlParams =
        new URLSearchParams(window.location.search);

    const savedName = urlParams.get("name");

    if (savedName && savedName.trim()) {
        startChristmas(savedName);
    }

});
