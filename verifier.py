
import glob

# Warning-sign words and the reason shown to the user.
# Add Tamil and Hindi words in Checkpoint P3-6.

RED_FLAG_WORDS = {
    "otp": "Asked for an OTP",
    "ஓடிபி": "Asked for an OTP",
    "atm pin": "Asked for an ATM PIN",
    "password": "Asked for a password",
    "cash": "Wants cash payment",
    "ஏடிஎம் பெண்": "Asked for an ATM PIN",
"பாஸ்வேர்ட் கேட்ட": "Asked for a password",
"இன்னைக்கு மட்டும் தான்": "Pressure to decide today",
"கண்டிப்பா கிடைக்கணும்": "Promises guaranteed money",
"ओटीपी": "Asked for an OTP",
"नखत पैसे देने": "Wants cash payment",
"एटीएम पिन": "Asked for an ATM PIN",
"पासवर्ड मांगा": "Asked for a password",
"सिर्फ आज के लिए": "Pressure to decide today",
"पक्के मिलेंगे": "Promises guaranteed money",
"दो गुना बन जाएंगे": "Promises to double your money",
"ऐप इंस्टॉल करने": "Asks you to install an app",
"இரண்டா மடங்க": "Promises to double your money",
"ஆப்பை இன்ஸ்டால் பண்ண": "Asks you to install an app",
    "பணமா கொடுக்க": "Wants cash payment",
    "today only": "Pressure to decide today",
    "guaranteed": "Promises guaranteed money",
    "double your money": "Promises to double your money",
    "install app": "Asks you to install an app",
}


def read_file(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def load_schemes():
    # Reads every file in data/schemes/
    texts = [
        read_file(path)
        for path in sorted(glob.glob("data/schemes/*.md"))
    ]
    return "\n\n".join(texts)


def build_system_prompt(language):
    """Returns the full instructions for the AI."""
    return (
        read_file("prompts/system_prompt.txt")
        + "\n\nVERIFIED GOVERNMENT SCHEMES:\n" + load_schemes()
        + "\n\nRED FLAGS:\n" + read_file("data/red_flags.md")
        + "\n\nReply in this language: " + language
        + '\nAlways answer as JSON: {"reply": "...", "verdict": "green" | "yellow" | "red" | "none"}'
    )


def quick_red_flags(message):
    """Returns a list of warning reasons found in the message."""
    text = message.lower()
    found = []

    for word, reason in RED_FLAG_WORDS.items():
        if word in text and reason not in found:
            found.append(reason)

    return found


# Run "python verifier.py" to test this file on its own
if __name__ == "__main__":
    print(quick_red_flags("He wants 500 rupees cash and asked for my OTP"))
    print(build_system_prompt("en-IN")[:300])
