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
// Check whether the browser supports speech recognition
const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;



if (!SpeechRecognition) {
    micBtn.textContent = "Voice not supported";
    micBtn.disabled = true;
} else {
    const recognizer = new SpeechRecognition();

    // What happens when the microphone button is clicked
    micBtn.onclick = () => {
        recognizer.lang = langSelect.value;
        recognizer.start();
        micBtn.textContent = "Listening...";
    };

    // What happens when speech is recognised
    recognizer.onresult = (event) => {
        micBtn.textContent = "🎤 Tap to speak";

        const userText = event.results[0][0].transcript;

        addBubble(userText, "user");
    };
}
function addBubble(text, cls) {
    const div = document.createElement("div");

    div.className = "bubble " + cls;
    div.textContent = text;

    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}