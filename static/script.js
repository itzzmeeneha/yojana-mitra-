const langSelect = document.getElementById("lang");
const welcomeMessage = document.getElementById("welcome-message");

const greetings = {
    "en-IN": {
        heading: "Vanakkam! Welcome to Yojana Mitra.",
        message: "I'm here to help you check whether a government scheme or offer is genuine. Speak to me or show me your documents!"
    },

    "ta-IN": {
        heading: "வணக்கம்! யோஜனா மித்ராவிற்கு வரவேற்கிறோம்.",
        message: "அரசு திட்டங்கள் மற்றும் சலுகைகள் உண்மையானவையா என்பதைச் சரிபார்க்க நான் உதவுகிறேன். என்னிடம் பேசுங்கள் அல்லது உங்கள் ஆவணங்களைக் காட்டுங்கள்!"
    },

    "hi-IN": {
        heading: "नमस्ते! योजना मित्र में आपका स्वागत है।",
        message: "मैं सरकारी योजनाओं और प्रस्तावों की सच्चाई जाँचने में आपकी मदद करूँगा। मुझसे बात करें या अपने दस्तावेज़ दिखाएँ!"
    }
};

// All the button and heading text, in each language
const pageText = {
    "en-IN": {
        tagline: "Before you sign, ask Mitra.",
        trust1: "Free to use",
        trust2: "Tamil · Hindi · English",
        trust3: "Never asks for OTP or PIN",
        footer: "Mitra helps you check. Always confirm at your bank or the official helpline before you pay.",
        chooseLang: "Choose your language",
        micIdle: "Tap to speak",
        micListening: "Listening… Tap to stop",
        micHint: "Tap the button and ask your question.",
        repeat: "🔁 Repeat last answer",
        examplesTitle: "Not sure what to ask?",
        examplesText: "Tap one of these questions to try.",
        examples: [
            { label: "Agent wants ₹500/month for pension", ask: "An agent wants ₹500 per month for a pension. Is it genuine?" },
            { label: "Someone asked me for my OTP", ask: "Someone asked me for my OTP. What should I do?" },
            { label: "Is Ayushman Bharat a government scheme?", ask: "Is Ayushman Bharat a government scheme?" }
        ],
        papersTitle: "Show me the papers",
        papersText: "Have a scheme document? Upload a photo so Mitra can help explain it.",
        papersButton: "📄 Show me the papers",
        shareTitle: "Share with your family",
        shareText: "Let your family know what Mitra found about this scheme.",
        shareButton: "Send to family →",
        thinking: "Thinking…",
        readingDoc: "Reading your document…",
        sentPhoto: "📄 Sent a photo of the papers"
    },

    "ta-IN": {
        tagline: "கையெழுத்திடும் முன், மித்ராவிடம் கேளுங்கள்.",
        trust1: "இலவசம்",
        trust2: "தமிழ் · हिंदी · English",
        trust3: "OTP, PIN ஒருபோதும் கேட்காது",
        footer: "மித்ரா சரிபார்க்க உதவுகிறது. பணம் கட்டும் முன் உங்கள் வங்கி அல்லது அதிகாரப்பூர்வ உதவி எண்ணில் உறுதிப்படுத்துங்கள்.",
        chooseLang: "உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்",
        micIdle: "பேச தொடவும்",
        micListening: "கேட்கிறேன்… நிறுத்த தொடவும்",
        micHint: "பொத்தானைத் தொட்டு உங்கள் கேள்வியைக் கேளுங்கள்.",
        repeat: "🔁 பதிலை மீண்டும் கேட்க",
        examplesTitle: "என்ன கேட்பது என்று தெரியவில்லையா?",
        examplesText: "இவற்றில் ஒரு கேள்வியைத் தொடவும்.",
        examples: [
            { label: "ஓய்வூதியத்திற்கு ஏஜென்ட் மாதம் ₹500 கேட்கிறார்", ask: "ஓய்வூதியத்திற்கு ஒரு ஏஜென்ட் மாதம் ₹500 கேட்கிறார். இது உண்மையா?" },
            { label: "ஒருவர் என் OTP-ஐக் கேட்டார்", ask: "ஒருவர் என் OTP-ஐக் கேட்டார். நான் என்ன செய்ய வேண்டும்?" },
            { label: "ஆயுஷ்மான் பாரத் அரசு திட்டமா?", ask: "ஆயுஷ்மான் பாரத் அரசு திட்டமா?" }
        ],
        papersTitle: "ஆவணங்களைக் காட்டுங்கள்",
        papersText: "திட்டக் காகிதத்தின் புகைப்படத்தை அனுப்புங்கள். மித்ரா அதை எளிதாக விளக்கும்.",
        papersButton: "📄 ஆவணத்தைக் காட்டுங்கள்",
        shareTitle: "குடும்பத்துடன் பகிருங்கள்",
        shareText: "மித்ரா கண்டறிந்ததை உங்கள் குடும்பத்திற்குத் தெரியப்படுத்துங்கள்.",
        shareButton: "குடும்பத்திற்கு அனுப்பு →",
        thinking: "யோசிக்கிறேன்…",
        readingDoc: "உங்கள் ஆவணத்தைப் படிக்கிறேன்…",
        sentPhoto: "📄 ஆவணத்தின் புகைப்படம் அனுப்பப்பட்டது"
    },

    "hi-IN": {
        tagline: "हस्ताक्षर करने से पहले, मित्र से पूछें।",
        trust1: "मुफ़्त",
        trust2: "தமிழ் · हिंदी · English",
        trust3: "कभी OTP या PIN नहीं माँगता",
        footer: "मित्र जाँचने में मदद करता है। पैसे देने से पहले अपने बैंक या सरकारी हेल्पलाइन से पुष्टि करें।",
        chooseLang: "अपनी भाषा चुनें",
        micIdle: "बोलने के लिए दबाएँ",
        micListening: "सुन रहा हूँ… रोकने के लिए दबाएँ",
        micHint: "बटन दबाएँ और अपना सवाल पूछें।",
        repeat: "🔁 जवाब फिर से सुनें",
        examplesTitle: "क्या पूछें, समझ नहीं आ रहा?",
        examplesText: "इनमें से कोई एक सवाल दबाएँ।",
        examples: [
            { label: "एजेंट पेंशन के लिए हर महीने ₹500 माँग रहा है", ask: "एक एजेंट पेंशन के लिए हर महीने ₹500 माँग रहा है। क्या यह सही है?" },
            { label: "किसी ने मुझसे मेरा OTP माँगा", ask: "किसी ने मुझसे मेरा OTP माँगा। मुझे क्या करना चाहिए?" },
            { label: "क्या आयुष्मान भारत सरकारी योजना है?", ask: "क्या आयुष्मान भारत सरकारी योजना है?" }
        ],
        papersTitle: "कागज़ दिखाइए",
        papersText: "योजना के कागज़ की फ़ोटो भेजें। मित्र उसे आसान भाषा में समझाएगा।",
        papersButton: "📄 कागज़ दिखाइए",
        shareTitle: "परिवार के साथ साझा करें",
        shareText: "मित्र ने जो पाया, वह अपने परिवार को बताएँ।",
        shareButton: "परिवार को भेजें →",
        thinking: "सोच रहा हूँ…",
        readingDoc: "आपका कागज़ पढ़ रहा हूँ…",
        sentPhoto: "📄 कागज़ की फ़ोटो भेजी"
    }
};

// Text for the chosen language
function t(key) {
    return (pageText[langSelect.value] || pageText["en-IN"])[key];
}

function updateWelcomeMessage() {
    const selectedLanguage = langSelect.value;
    const greeting = greetings[selectedLanguage];

    welcomeMessage.querySelector("h3").textContent = greeting.heading;
    welcomeMessage.querySelector("p").textContent = greeting.message;
}

// Change every label on the page to the chosen language
function updatePageLanguage() {
    updateWelcomeMessage();
    document.documentElement.lang = langSelect.value.slice(0, 2);

    document.querySelectorAll("[data-text]").forEach((el) => {
        el.textContent = t(el.dataset.text);
    });

    t("examples").forEach((example, i) => {
        document.getElementById("example" + (i + 1)).textContent = example.label;
    });

    document.getElementById("repeat").textContent = t("repeat");
    setMicLabel();

    // Highlight the chosen language button
    document.querySelectorAll(".lang-btn").forEach((btn) => {
        const chosen = btn.dataset.lang === langSelect.value;
        btn.classList.toggle("active", chosen);
        btn.setAttribute("aria-pressed", chosen);
    });
}

// The big language buttons set the (hidden) dropdown
document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.onclick = () => {
        langSelect.value = btn.dataset.lang;
        langSelect.dispatchEvent(new Event("change"));
    };
});

langSelect.addEventListener("change", updatePageLanguage);
// Get the microphone and chat elements from HTML
const micBtn = document.getElementById("mic");
const chatBox = document.getElementById("chat");

// Get the photo upload input
const photoInput = document.getElementById("photo");
// Handle photo uploads
photoInput.addEventListener("change", () => {
    const file = photoInput.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
        addPhotoBubble(reader.result, file);
        askMitra("", reader.result);
        photoInput.value = "";
    };

    reader.onerror = () => {
        alert("Could not read the image. Please try again.");
        photoInput.value = "";
    };

    reader.readAsDataURL(file);
});

// Check whether the browser supports speech recognition
const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
let recognizer;
let isListening = false;
let isSpeaking = false;

// Microphone drawing shown on the big button
const MIC_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="9" y="2" width="6" height="12" rx="3"/>' +
    '<path d="M5 10v1a7 7 0 0 0 14 0v-1"/><path d="M12 18v4"/><path d="M8 22h8"/></svg>';

// Show the right mic text for the chosen language
function setMicLabel() {
    if (!SpeechRecognition) return;
    const label = document.createElement("span");
    label.textContent = isListening ? t("micListening") : t("micIdle");
    micBtn.innerHTML = MIC_ICON;
    micBtn.appendChild(label);
    micBtn.classList.toggle("listening", isListening);
}

if (!SpeechRecognition) {
    micBtn.textContent = "Voice not supported";
    micBtn.disabled = true;
} else {
    recognizer = new SpeechRecognition();
    // Keep listening through short pauses; we decide when the person is done
    recognizer.continuous = true;
    recognizer.interimResults = true;   // see words while they are being said

    // How long to wait after the last word before sending (elderly users pause a lot)
    const SILENCE_MS = 3000;
    let silenceTimer = null;
    let heardText = "";
    const micHint = document.querySelector(".mic-hint");

    // Called when the person has finished (long pause, or they tapped the mic)
    function finishListening() {
        if (!isListening) return;
        isListening = false;
        clearTimeout(silenceTimer);
        try {
            recognizer.stop();
        } catch (error) {
            console.log("Microphone stop:", error);
        }
        setMicLabel();
        micHint.textContent = t("micHint");

        const userText = heardText.trim();
        heardText = "";
        if (userText) {
            addBubble(userText, "user");
            askMitra(userText, null);
        }
    }

    // Toggle microphone when clicked
    micBtn.onclick = () => {
        if (isListening) {
            finishListening();   // tapping again sends what was heard so far
        } else {
            heardText = "";
            recognizer.lang = langSelect.value;
            isListening = true;
            setMicLabel();
            recognizer.start();
        }
    };

    // Words arrive bit by bit; restart the 3-second wait after each one
    recognizer.onresult = (event) => {
        if (!isListening) return;

        let text = "";
        for (let i = 0; i < event.results.length; i++) {
            text += event.results[i][0].transcript + " ";
        }
        heardText = text.replace(/\s+/g, " ").trim();
        micHint.textContent = "“" + heardText + "”";   // show what Mitra heard

        clearTimeout(silenceTimer);
        silenceTimer = setTimeout(finishListening, SILENCE_MS);
    };

    // The browser can end the mic by itself (e.g. long silence): send what was heard
    recognizer.onend = () => {
        finishListening();
    };
    // Handle microphone permission errors
    recognizer.onerror = (event) => {
        if (
            event.error === "not-allowed" ||
            event.error === "service-not-allowed"
        ) {
            heardText = "";
            finishListening();
        }
    };
}
// Remember the conversation
let history = [];
let lastReply = "";
const repeatBtn = document.getElementById("repeat");

repeatBtn.onclick = () => {
    if (lastReply) {
        speak(lastReply);
    }
};
// Make Mitra speak its reply
let currentAudio = null;
let speakCount = 0;

// Stop any voice that is still playing
function stopSpeaking() {
    speechSynthesis.cancel();
    if (currentAudio) {
        currentAudio.pause();
        currentAudio = null;
    }
}

// Called when Mitra finishes speaking: turn the mic back on
function doneSpeaking() {
    isSpeaking = false;

    if (isListening && recognizer) {
        try {
            recognizer.start();
        } catch (error) {
            console.log("Microphone resume:", error);
        }
    }
}

async function speak(text) {
    stopSpeaking();
    const myTurn = ++speakCount;

    isSpeaking = true;

    if (isListening && recognizer) {
        try {
            recognizer.stop();
        } catch (error) {
            console.log("Microphone pause:", error);
        }
    }

    // 1. Ask the server for the voice (same voice on every device)
    try {
        const res = await fetch("/speak", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: text, language: langSelect.value })
        });
        if (!res.ok) throw new Error("server voice failed");

        const blob = await res.blob();
        if (myTurn !== speakCount) return;   // a newer reply started speaking

        const audio = new Audio(URL.createObjectURL(blob));
        currentAudio = audio;
        audio.onended = () => {
            URL.revokeObjectURL(audio.src);
            if (myTurn === speakCount) doneSpeaking();
        };
        await audio.play();
        return;
    } catch (error) {
        console.log("Using the device's voice instead:", error);
        if (myTurn !== speakCount) return;
    }

    // 2. Backup: the device's own voice
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langSelect.value;
    utterance.onend = doneSpeaking;
    utterance.onerror = () => {
        isSpeaking = false;
    };
    speechSynthesis.speak(utterance);
}
// Send the user's question to the backend
async function askMitra(text, image) {
    const waiting = addBubble(image ? t("readingDoc") : t("thinking"), "bot thinking");
    waiting.scrollIntoView({ behavior: "smooth", block: "center" });

    try {
        const res = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: text,
                image: image,
                language: langSelect.value,
                history: history
            })
        });

        const data = await res.json();

        document.querySelector(".thinking")?.remove();

        addMitraResponse(data.reply, data.verdict, data.flags);

        speak(data.reply);

        lastReply = data.reply;

        history.push(
            { role: "user", text: text || "[photo]" },
            { role: "model", text: data.reply }
        );

    } catch (error) {
        document.querySelector(".thinking")?.remove();
        addBubble("Sorry, something went wrong. Please try again.", "bot");
        console.error("Error:", error);
    }
}
// Example questions: ask in the chosen language
[0, 1, 2].forEach((i) => {
    document.getElementById("example" + (i + 1)).onclick = () => {
        const text = t("examples")[i].ask;
        addBubble(text, "user");
        askMitra(text, null);
    };
});
function addBubble(text, cls) {
    const div = document.createElement("div");

    div.className = "bubble " + cls;
    div.textContent = text;

    chatBox.appendChild(div);
    div.scrollIntoView({ behavior: "smooth", block: "nearest" });
    return div;
}

// Shows a small preview of the uploaded photo (or the PDF's name) in the chat
function addPhotoBubble(dataUrl, file) {
    const div = document.createElement("div");
    div.className = "bubble user photo-bubble";

    if (file.type.startsWith("image/")) {
        const img = document.createElement("img");
        img.src = dataUrl;
        img.alt = "";
        div.appendChild(img);
    } else {
        const name = document.createElement("div");
        name.className = "file-name";
        name.textContent = "📄 " + file.name;
        div.appendChild(name);
    }

    const caption = document.createElement("div");
    caption.textContent = t("sentPhoto");
    div.appendChild(caption);

    chatBox.appendChild(div);
    return div;
}
function addMitraResponse(reply, verdict, flags) {
    // Keep the previous verdict card, but give it a different ID
    const previousVerdict = document.getElementById("verdict");

    if (previousVerdict) {
        previousVerdict.id = "previous-verdict";
    }

    // Create one container for Mitra's reply and its verdict
    const responseGroup = document.createElement("div");
    responseGroup.className = "bot-response";

    // Create Mitra's reply bubble
    const replyBubble = document.createElement("div");
    replyBubble.className = "bubble bot";
    replyBubble.textContent = reply;

    // Create a new verdict area for this reply
    const verdictBox = document.createElement("div");
    verdictBox.id = "verdict";

    responseGroup.appendChild(replyBubble);
    responseGroup.appendChild(verdictBox);

    chatBox.appendChild(responseGroup);

    // Use Christie's existing verdict function
    showVerdict(verdict, flags);

    // Hide the empty card when there is no verdict
    if (!["green", "yellow", "red"].includes(verdict)) {
        verdictBox.style.display = "none";
    }

    // Bring Mitra's answer into view (helps on phones)
    responseGroup.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Set all the text once the page has loaded
updatePageLanguage();