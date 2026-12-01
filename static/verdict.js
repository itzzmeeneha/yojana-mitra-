
// Person 2's script.js calls showVerdict(verdict, flags) after every answer.
function showVerdict(verdict, flags) {
    const box = document.getElementById("verdict");
    const styles = {
        green: {
            label: "🟢 Looks like a real government scheme",
            color: "#d9f5dd"
        },
        yellow: {
            label: "🟡 Private product or not sure – read carefully",
            color: "#fff3c4"
        },
        red: {
            label: "🔴 Warning signs – don't pay yet",
            color: "#ffd6d6"
        },
    };

    const s = styles[verdict];
    if (!s) {
        box.innerHTML = "";
        box.style.background = "none";
        return;
    }

    let html = "<strong>" + s.label + "</strong>";

    if (flags && flags.length) {
        html += "<ul><li>" + flags.join("</li><li>") + "</li></ul>";
    }

    html += "<p>Always confirm at your bank or the official helpline.</p>";

    box.innerHTML = html;
    box.style.background = s.color;
    box.style.padding = "20px";
    box.style.borderRadius = "16px";
    box.style.fontSize = "22px";
}

// "Send to family" button: opens WhatsApp with the result typed in
document.getElementById("share").onclick = () => {
    const verdictText = document.getElementById("verdict").innerText;
    const answer = typeof lastReply !== "undefined" ? lastReply : "";
    const message = "Yojana Mitra check:\n" + verdictText + "\n\nMitra said: " + answer;

    window.open("https://wa.me/?text=" + encodeURIComponent(message), "_blank");
};
