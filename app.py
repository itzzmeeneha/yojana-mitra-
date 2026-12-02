import os, io, json, base64
from flask import Flask, render_template, request, jsonify, send_file
from gtts import gTTS
from dotenv import load_dotenv
from google import genai
from google.genai import types
from verifier import build_system_prompt, quick_red_flags   # Person 3's file

load_dotenv()
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
MODEL = "gemini-3.5-flash-lite"  # change to the current free model in AI Studio

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    message = data.get("message") or ""
    language = data.get("language", "en-IN")

    # 1. Person 3's code: instructions for the AI + quick automatic scam checks
    system = build_system_prompt(language)
    flags = quick_red_flags(message)
    if flags:
        system += "\n\nAUTOMATIC CHECKS FOUND THESE WARNING SIGNS: " + "; ".join(flags)

    # 2. The conversation so far, so Mitra remembers what was said
    contents = []
    for turn in data.get("history", []):
        contents.append(types.Content(role=turn["role"], parts=[types.Part(text=turn["text"])]))

    # 3. The new message, plus the photo if one was sent
    parts = [types.Part(text=message or "Please read this document and check if it is genuine.")]
    if data.get("image"):
        header, b64 = data["image"].split(",", 1)          # "data:image/jpeg;base64,...."
        mime = header.split(";")[0].split(":")[1]
        parts.append(types.Part.from_bytes(data=base64.b64decode(b64), mime_type=mime))
    contents.append(types.Content(role="user", parts=parts))

    # 4. Ask Gemini and send the answer back to the webpage
    try:
        resp = client.models.generate_content(
            model=MODEL,
            contents=contents,
            config=types.GenerateContentConfig(
                system_instruction=system,
                temperature=0.3,
                response_mime_type="application/json",
            ),
        )
        result = json.loads(resp.text)
        reply = result.get("reply", "")
        verdict = result.get("verdict", "none")
        if flags and verdict == "green":
            verdict = "yellow"   # never show green when warning signs were found
        return jsonify({"reply": reply, "verdict": verdict, "flags": flags})
    except Exception as e:
        print("Error:", e)
        return jsonify({"reply": "Sorry, I could not answer right now. Please try again.",
                        "verdict": "none", "flags": []}), 500


# Turns Mitra's reply into an MP3 so it sounds the same on every device
VOICES = {
    "en-IN": ("en", "co.in"),   # English with an Indian accent
    "ta-IN": ("ta", "com"),
    "hi-IN": ("hi", "com"),
}


@app.route("/speak", methods=["POST"])
def speak():
    data = request.get_json()
    text = (data.get("text") or "").strip()
    lang, tld = VOICES.get(data.get("language"), ("en", "co.in"))
    if not text:
        return jsonify({"error": "no text"}), 400
    try:
        audio = io.BytesIO()
        gTTS(text, lang=lang, tld=tld).write_to_fp(audio)
        audio.seek(0)
        return send_file(audio, mimetype="audio/mpeg")
    except Exception as e:
        print("Voice error:", e)
        return jsonify({"error": "voice failed"}), 500   # the page then uses the device's voice


if __name__ == "__main__":
    app.run(debug=True)
