
// Person 2's script.js calls showVerdict(verdict, flags) after every answer.

// Verdict text in each language
const verdictText = {
    "en-IN": {
        green: "🟢 Looks like a real government scheme",
        yellow: "🟡 Private product or not sure – read carefully",
        red: "🔴 Warning signs – don't pay yet",
        confirm: "Always confirm at your bank or the official helpline."
    },
    "ta-IN": {
        green: "🟢 உண்மையான அரசு திட்டம் போல் தெரிகிறது",
        yellow: "🟡 தனியார் திட்டம் அல்லது உறுதியில்லை – கவனமாகப் படியுங்கள்",
        red: "🔴 எச்சரிக்கை – இப்போது பணம் கொடுக்காதீர்கள்",
        confirm: "எப்போதும் உங்கள் வங்கி அல்லது அதிகாரப்பூர்வ உதவி எண்ணில் உறுதிப்படுத்துங்கள்."
    },
    "hi-IN": {
        green: "🟢 असली सरकारी योजना लगती है",
        yellow: "🟡 निजी योजना या पक्का नहीं – ध्यान से पढ़ें",
        red: "🔴 खतरे के संकेत – अभी पैसे न दें",
        confirm: "हमेशा अपने बैंक या सरकारी हेल्पलाइन से पुष्टि करें।"
    }
};

function showVerdict(verdict, flags) {
    const box = document.getElementById("verdict");
    const language = document.getElementById("lang").value;
    const words = verdictText[language] || verdictText["en-IN"];

    if (!["green", "yellow", "red"].includes(verdict)) {
        box.innerHTML = "";
        box.className = "";
        return;
    }

    const title = document.createElement("strong");
    title.textContent = words[verdict];
    box.replaceChildren(title);

    // Warning signs found by verifier.py
    if (flags && flags.length) {
        const list = document.createElement("ul");
        flags.forEach((flag) => {
            const item = document.createElement("li");
            item.textContent = flag;
            list.appendChild(item);
        });
        box.appendChild(list);
    }

    const confirm = document.createElement("p");
    confirm.textContent = words.confirm;
    box.appendChild(confirm);

    // Colours come from style.css (.verdict-green / -yellow / -red)
    box.className = "verdict-card verdict-" + verdict;
}

// "Send to family" button: opens WhatsApp with the result typed in
document.getElementById("share").onclick = () => {
    const verdictBox = document.getElementById("verdict");   // empty until Mitra has answered
    const verdictText = verdictBox ? verdictBox.innerText : "";
    const answer = typeof lastReply !== "undefined" ? lastReply : "";
    const message = "Yojana Mitra check:\n" + verdictText + "\n\nMitra said: " + answer;

    window.open("https://wa.me/?text=" + encodeURIComponent(message), "_blank");
};
