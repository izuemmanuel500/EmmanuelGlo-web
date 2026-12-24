
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // EMMANUEL GLOW WEB
    // CHRISTMAS EXPERIENCE 2026
    // SANTA EMMANUEL UPGRADE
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

    const santaChatMessages = $("santaChatMessages");
    const santaChatInput = $("santaChatInput");
    const santaSendButton = $("santaSendButton");
    const santaMicButton = $("santaMicButton");
    const santaVoiceButton = $("santaVoiceButton");

    let currentName = "";
    let giftOpened = false;
    let santaVoiceEnabled = false;
    let recognition = null;
    let conversationStarted = false;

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
    // SANTA VOICE
    // ==========================================

    function santaSpeak(message) {
        if (!santaVoiceEnabled || !("speechSynthesis" in window)) {
            return;
        }

        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(message);

        speech.lang = "en-US";
        speech.rate = 0.88;
        speech.pitch = 0.85;
        speech.volume = 1;

        window.speechSynthesis.speak(speech);
    }

    if (santaVoiceButton) {
        santaVoiceButton.addEventListener("click", function () {

            if (!("speechSynthesis" in window)) {
                showToast("Santa's voice is not supported by this browser.");
                return;
            }

            santaVoiceEnabled = !santaVoiceEnabled;

            if (santaVoiceEnabled) {
                santaVoiceButton.textContent = "🔊 SANTA'S VOICE ON";
                santaSpeak("Ho ho ho! Merry Christmas! Welcome to my Christmas house!");
                showToast("Santa's voice is now enabled!");
            } else {
                window.speechSynthesis.cancel();
                santaVoiceButton.textContent = "🔊 ENABLE SANTA'S VOICE";
                showToast("Santa's voice is turned off.");
            }
        });
    }

    // ==========================================
    // SANTA CHAT MESSAGE DISPLAY
    // ==========================================

    function addChatMessage(message, sender) {

        if (!santaChatMessages) return;

        const messageBox = document.createElement("div");

        messageBox.className =
            "chat-message " +
            (sender === "visitor" ? "visitor-message" : "santa-message");

        const speaker = document.createElement("span");
        speaker.className = "chat-speaker";

        speaker.textContent =
            sender === "visitor" ? currentName : "Santa Emmanuel";

        const paragraph = document.createElement("p");
        paragraph.textContent = message;

        messageBox.appendChild(speaker);
        messageBox.appendChild(paragraph);

        santaChatMessages.appendChild(messageBox);

        santaChatMessages.scrollTop =
            santaChatMessages.scrollHeight;

        if (sender === "santa") {
            santaSpeak(message);
        }
    }

    // ==========================================
    // SANTA'S PERSONAL RESPONSES
    // ==========================================

    function getSantaReply(message) {

        const text = message.toLowerCase();

        if (
            text.includes("how are you") ||
            text.includes("how are u") ||
            text.includes("how is santa")
        ) {
            return "Ho ho ho! I'm doing wonderfully, " + currentName +
                "! Christmas is making me very happy. How are you doing?";
        }

        if (
            text.includes("i am fine") ||
            text.includes("i'm fine") ||
            text.includes("am fine") ||
            text.includes("i am good") ||
            text.includes("i'm good")
        ) {
            return "That makes Santa very happy, " + currentName +
                "! Keep smiling. You deserve a beautiful Christmas! ❤️";
        }

        if (
            text.includes("not fine") ||
            text.includes("sad") ||
            text.includes("bad") ||
            text.includes("not happy")
        ) {
            return "Oh dear, " + currentName +
                ". Santa is sending you a big Christmas hug. I hope things get better. You are important, and you deserve kindness. ❤️";
        }

        if (
            text.includes("have you eaten") ||
            text.includes("have you eat") ||
            text.includes("have you had food")
        ) {
            return "Ho ho ho! Of course! I have been eating Christmas cookies! 😂 Have you eaten your Christmas food, " +
                currentName + "?";
        }

        if (
            text.includes("i have eaten") ||
            text.includes("i ate") ||
            text.includes("yes i have") ||
            text.includes("i don chop")
        ) {
            return "Excellent! 😂 Santa hopes you enjoyed your food. Please remember to save some chicken for me!";
        }

        if (
            text.includes("i have not eaten") ||
            text.includes("not eaten") ||
            text.includes("haven't eaten") ||
            text.includes("no food")
        ) {
            return "Oh no, " + currentName +
                "! Please make sure you get something to eat. Santa wants you happy and healthy this Christmas. ❤️";
        }

        if (
            text.includes("merry christmas") ||
            text.includes("happy christmas")
        ) {
            return "Merry Christmas to you too, " + currentName +
                "! May your home be filled with love, peace and happiness! 🎄";
        }

        if (
            text.includes("thank you") ||
            text.includes("thanks")
        ) {
            return "You're very welcome, " + currentName +
                "! Santa appreciates you. Keep spreading happiness! ❤️";
        }

        if (
            text.includes("gift") ||
            text.includes("present")
        ) {
            return "Ho ho ho! I love Christmas gifts! You can choose one above and send it straight to me! 🎁";
        }

        if (
            text.includes("who are you") ||
            text.includes("your name")
        ) {
            return "I'm Santa Emmanuel, the Christmas host of Emmanuel Glow Web! Welcome to my Christmas world! 🎅";
        }

        if (
            text.includes("where are you") ||
            text.includes("where is santa")
        ) {
            return "I'm right here at my Christmas house, " + currentName +
                "! The North Pole is full of gifts and Christmas magic! ❄️";
        }

        if (
            text.includes("love you") ||
            text.includes("i love you")
        ) {
            return "Awww! Santa loves spreading happiness too, " +
                currentName + "! Sending you Christmas love! ❤️";
        }

        if (
            text.includes("bye") ||
            text.includes("goodbye")
        ) {
            return "Goodbye, " + currentName +
                "! Have a wonderful Christmas. Don't forget to share happiness! 🎄";
        }

        return "Ho ho ho! That's interesting, " + currentName +
            "! Tell Santa more. I'm enjoying our Christmas conversation! 🎅";
    }

    // ==========================================
    // START CHAT
    // ==========================================

    function startSantaConversation() {

        if (!santaChatMessages || conversationStarted) return;

        conversationStarted = true;

        santaChatMessages.innerHTML = "";

        const greeting =
            "Ho ho ho! Merry Christmas, " + currentName +
            "! Welcome to my Christmas house. How are you doing today? Have you eaten?";

        addChatMessage(greeting, "santa");

        if (santaStatus) {
            santaStatus.textContent = "Happy to see " + currentName + "! ❤️";
        }
    }

    // ==========================================
    // SEND CHAT MESSAGE
    // ==========================================

    function sendSantaMessage() {

        if (!santaChatInput) return;

        const message = santaChatInput.value.trim();

        if (!message) return;

        addChatMessage(message, "visitor");

        santaChatInput.value = "";

        const reply = getSantaReply(message);

        setTimeout(() => {
            addChatMessage(reply, "santa");
        }, 700);
    }

    if (santaSendButton) {
        santaSendButton.addEventListener("click", sendSantaMessage);
    }

    if (santaChatInput) {
        santaChatInput.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                sendSantaMessage();
            }
        });
    }

    // ==========================================
    // MICROPHONE SUPPORT
    // ==========================================

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (SpeechRecognition) {

        recognition = new SpeechRecognition();

        recognition.lang = "en-US";
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onresult = function (event) {

            const spokenText =
                event.results[0][0].transcript;

            if (santaChatInput) {
                santaChatInput.value = spokenText;
                sendSantaMessage();
            }
        };

        recognition.onerror = function () {
            showToast("Microphone could not hear you. Please type instead.");
        };

        recognition.onend = function () {
            if (santaMicButton) {
                santaMicButton.textContent = "🎤 TALK TO SANTA";
            }
        };

        if (santaMicButton) {
            santaMicButton.addEventListener("click", function () {

                try {
                    recognition.start();
                    santaMicButton.textContent = "🎤 LISTENING...";
                } catch (error) {
                    showToast("Microphone is already active.");
                }
            });
        }

    } else if (santaMicButton) {

        santaMicButton.addEventListener("click", function () {
            showToast("Voice input is unavailable. Please type your message.");
        });
    }

