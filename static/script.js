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

function updateWelcomeMessage() {
    const selectedLanguage = langSelect.value;
    const greeting = greetings[selectedLanguage];

    welcomeMessage.querySelector("h3").textContent = greeting.heading;
    welcomeMessage.querySelector("p").textContent = greeting.message;
}

langSelect.addEventListener("change", updateWelcomeMessage);

updateWelcomeMessage();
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
        addBubble("📄 Sent a photo of the papers", "user");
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

if (!SpeechRecognition) {
    micBtn.textContent = "Voice not supported";
    micBtn.disabled = true;
} else {
    recognizer = new SpeechRecognition();
    // Keep listening continuously
    recognizer.continuous = true;
    recognizer.interimResults = false;

    // Toggle microphone when clicked
    micBtn.onclick = () => {
        if (isListening) {
            isListening = false;
            recognizer.stop();
            micBtn.textContent = "🎤 Tap to speak";
            micBtn.classList.remove("listening");
        } else {
            recognizer.lang = langSelect.value;
            isListening = true;
            micBtn.textContent = "Listening... Click to stop";
            micBtn.classList.add("listening");
            recognizer.start();
        }
    };

    // Handle recognised speech
    recognizer.onresult = (event) => {
        for (let i = event.resultIndex; i < event.results.length; i++) {
            if (event.results[i].isFinal) {
                const userText = event.results[i][0].transcript.trim();

                if (userText) {
                    addBubble(userText, "user");
                    askMitra(userText, null);
                }
            }
        }
    };

    // Restart if the browser ends recognition automatically
    recognizer.onend = () => {
    if (isListening && !isSpeaking) {
        setTimeout(() => {
            if (isListening && !isSpeaking) {
                try {
                    recognizer.start();
                } catch (error) {
                    console.log("Microphone restart:", error);
                }
            }
        }, 300);
    } else if (!isListening) {
        micBtn.textContent = "🎤 Tap to speak";
        micBtn.classList.remove("listening");
    }
};
    // Handle microphone permission errors
    recognizer.onerror = (event) => {
        if (
            event.error === "not-allowed" ||
            event.error === "service-not-allowed"
        ) {
            isListening = false;
            micBtn.textContent = "🎤 Tap to speak";
            micBtn.classList.remove("listening");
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
    addBubble("Thinking...", "bot thinking");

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
document.getElementById("example1").onclick = () => {
    const text = "An agent wants ₹500 per month for a pension. Is it genuine?";
    addBubble(text, "user");
    askMitra(text, null);
};

document.getElementById("example2").onclick = () => {
    const text = "Someone asked me for my OTP. What should I do?";
    addBubble(text, "user");
    askMitra(text, null);
};

document.getElementById("example3").onclick = () => {
    const text = "Is Ayushman Bharat a government scheme?";
    addBubble(text, "user");
    askMitra(text, null);
};
function addBubble(text, cls) {
    const div = document.createElement("div");

    div.className = "bubble " + cls;
    div.textContent = text;

    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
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

    chatBox.scrollTop = chatBox.scrollHeight;
}