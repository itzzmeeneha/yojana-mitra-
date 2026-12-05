
# Yojana Mitra

### Before you sign, ask Mitra.

**A voice-first assistant that helps elderly people check suspicious "government scheme" offers before they pay money or sign paperwork.**

**Live demo:** https://yojana-mitra-us.onrender.com

Yojana Mitra lets users speak in **Tamil, Hindi, or English**, or share a photo of an offer document. It compares the offer with the project's list of verified government schemes, looks for warning signs, and explains what the user should do next in simple language.

> **Important:** Yojana Mitra is a hackathon prototype, not a government service or an official verification authority. Its response is a preliminary safety check, not proof that an offer is genuine or fraudulent.


## The problem

Elderly people, especially in rural communities, may be approached by agents offering products that are presented as government schemes. An offer may promise a pension or financial benefit in return for a monthly payment, while hiding important conditions in complicated paperwork.

This can be difficult to assess when the person is not comfortable reading English, does not know the eligibility rules, or is being pressured to decide quickly. A person may not know which questions to ask or where to verify the offer.

Yojana Mitra is designed to make that first check easier: **listen to the offer, explain the warning signs, and encourage the user to verify before paying or signing.**

## Who it helps

- **Elderly people in villages and rural communities** who are approached with pension, benefit, or other scheme-related offers.
- **People who prefer speaking** rather than typing or reading long documents.
- **Tamil-, Hindi-, and English-speaking users** who need a simple explanation of an offer.
- **Family members and caregivers** who want to help an older person understand an offer and share the result with them.

The interface is intended to be simple and voice-led, with clear verdicts and straightforward next steps.


## What Yojana Mitra does

1. **Listens in three languages** - users can speak in Tamil, Hindi, or English.

2. **Reads offer documents** - users can upload a photo or PDF of the papers they have been given, so the key terms can be explained in everyday language.

3. **Checks against a verified-scheme list** - the assistant uses the scheme information stored in the project's `data/schemes/` files. It must not assume that an unfamiliar scheme is genuine.

4. **Looks for warning signs**, including:
   - Requests for cash or payment to a personal account or UPI ID.
   - No official receipt.
   - A private company presenting itself as a government scheme.
   - Age or eligibility details that do not match the scheme rules.
   - Guaranteed or unusually high returns.
   - Pressure to decide immediately, such as "today only" or "sign now".
   - Requests for an OTP, ATM PIN, password, or app installation.
   - Refusal to let the person take the papers home or show them to family.
   - Missing company name, address, or registration details.

5. **Gives a clear verdict** with a short explanation and a suggested next step.

6. **Lets the user share the result with family** through the WhatsApp sharing button.


## Understanding the verdict

| Verdict | What it means | What the user should do |
|---|---|---|
| 🟢 **Green - Looks like a real government scheme** | The offer appears to match information in the project's verified-scheme list, with no warning signs detected. This is not a guarantee of safety. | Confirm the details with the bank or official helpline before proceeding. |
| 🟡 **Yellow - Private product or not sure** | The offer may be a private product, the information may be incomplete, or the scheme is not in the verified list. Mitra cannot confirm it. | Do not assume it is a government scheme. Ask for written details and verify with the bank or official office. |
| 🔴 **Red - Warning signs; don't pay yet** | One or more warning signs have been identified. | Do not pay or share sensitive information. Check with the bank or official helpline first. |
| **No verdict** | The user has asked a general question rather than submitted an offer to check. | Continue the conversation or provide the details of the offer. |


## Safety comes first

Yojana Mitra is designed to encourage careful decisions, not to make official financial or government approvals.

- **No absolute guarantees:** Mitra must never claim that an offer is "100% safe" or "100% fraud".
- **Verified scheme information:** An offer should only be treated as a government scheme if it appears in the project's verified-scheme files. If it is not listed, Mitra must say that it cannot confirm the offer.
- **Protect sensitive information:** Mitra must never ask users for their Aadhaar number, OTP, ATM PIN, passwords, or bank details.
- **Do not rush decisions:** A red verdict means do not pay yet. A yellow verdict means the offer needs further checking.
- **Verify independently:** Users should confirm offers through their bank, an official helpline, or a government office.
- **Respectful communication:** Mitra should use short, clear, patient, and non-judgmental explanations.

### Privacy

The prototype is designed not to save user photos or conversations in its own project storage. However, messages and uploaded images are sent to Gemini for processing.

Users should avoid submitting sensitive personal or financial information. API keys and private user information must never be uploaded to the public GitHub repository.

**Remember:** A green verdict is not an official government approval or a guarantee that an offer is safe.


## How it works

1. **User input:** The user speaks to Mitra in Tamil, Hindi, or English, or uploads a photo/PDF of an offer document.

2. **Frontend to backend:** The webpage sends the user's message, selected language, and uploaded document to the Flask `/chat` endpoint.

3. **Verification and processing:** The backend combines the verified scheme information, AI instructions, and quick red-flag checks from `verifier.py`.

4. **AI response:** The information is sent to Google Gemini, which generates a response containing an explanation, verdict, and warning flags where applicable.

5. **Displaying the result:** The webpage displays the response and reads it aloud. `verdict.js` displays the corresponding verdict card.

6. **Sharing:** The user can share the result with family members through WhatsApp.


## How to use it

1. Start the Flask application using `python app.py`.
2. Open Google Chrome and visit `http://127.0.0.1:5000`.
3. Select your preferred language: Tamil, Hindi, or English.
4. Tap the microphone button and describe the offer you received. Mention details such as:
   - What benefit or pension is being promised.
   - How much money you are being asked to pay.
   - How often you need to pay.
   - Any conditions mentioned by the agent.
5. To check the paperwork, select **Show me papers** and upload a clear photo or PDF of the document.
6. Read or listen to Mitra's explanation and check the verdict.
7. Follow the suggested next steps. Confirm the offer with your bank or an official helpline before paying or signing.
8. Use the WhatsApp sharing option to share the result with family members.

**Important tip:** Never enter or upload your OTP, Aadhaar number, ATM PIN, password, or confidential bank details.


## Screenshots

### 1. Homepage
The main interface of Yojana Mitra.

![Yojana Mitra Homepage](screenshots/01-homepage.png)

### 2. Chat Response
Mitra's response to a user's question.

![Chat Response](screenshots/02-chat-response.png)

### 3. Document Verdict
The verdict displayed after checking an offer document.

![Document Verdict](screenshots/03-document-verdict.png)

### 4. Mobile View
The application interface on a mobile screen.

![Mobile View](screenshots/04-mobile-view.png)


## Example safety checks

The following two Tamil test cases were checked again during the team's answer-quality testing:

- **₹500 every month for a government pension, user is 60:** Expected and returned verdict - **Red**. The response explains the age mismatch with Atal Pension Yojana and advises checking with the bank.

- **A scheme name that is not in the verified files:** Expected and returned verdict - **Yellow**. The response says that the scheme cannot be confirmed and recommends checking with a bank or Taluk office.

These are sample checks, not proof that every possible scam or genuine scheme can be identified.


## Technology

| Technology | Purpose |
|---|---|
| Python | Backend programming and application logic |
| Flask | Handles communication between the webpage and backend through the `/chat` endpoint |
| Google Gemini (`google-genai`) | Understands user messages and uploaded documents and generates responses |
| HTML | Structures the webpage |
| CSS | Styles the interface and makes it mobile-friendly |
| JavaScript | Handles voice input, chat interactions, spoken responses, verdict display, and WhatsApp sharing |
| Markdown | Stores verified government scheme information and warning signs |


## Installation and running

### Requirements

Before running Yojana Mitra, make sure you have:

- Python installed on your computer.
- Google Chrome (recommended for voice features).
- A Google Gemini API key from [Google AI Studio](https://aistudio.google.com/).

### Steps to run locally

**1. Clone the repository**

Clone the Yojana Mitra repository from GitHub and open the project folder in VS Code.

**2. Install dependencies**

Open the terminal in VS Code and run:

```bash
python -m pip install -r requirements.txt
```

The project uses the following Python packages:

- Flask
- python-dotenv
- google-genai

**3. Configure the API key**

Create a file named `.env` in the project's root folder and add:

```env
GEMINI_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with your own Gemini API key.

**Important:** Never commit or push your `.env` file to GitHub. It contains your private API key.

**4. Start the application**

Run the following command in the VS Code terminal:

```bash
python app.py
```

**5. Open the application**

Open Google Chrome and visit:

```text
http://127.0.0.1:5000
```

Yojana Mitra should now be running locally on your computer.

**Note:** Voice input is intended to work in Chrome on localhost (`127.0.0.1`) or an HTTPS website. Speech recognition and spoken responses may vary depending on the browser, device, and language. Text interaction remains available as a fallback.

---

## Project structure

The repository is organized as follows:

```text
yojana-mitra/
│
├── app.py
├── requirements.txt
├── .env                  (local only - never commit)
├── .gitignore
├── verifier.py
│
├── data/
│   ├── red_flags.md
│   └── schemes/
│       ├── neha.md
│       ├── alisha.md
│       └── christie.md
│
├── prompts/
│   └── system_prompt.txt
│
├── screenshots/
│   ├── 01-homepage.png
│   ├── 02-chat-response.png
│   ├── 03-document-verdict.png
│   └── 04-mobile-view.png
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    ├── script.js
    └── verdict.js
```

---

## Current scope and limitations

- Scheme verification depends on the information available in the project's verified-scheme files.
- If a scheme is not listed, Mitra reports that it cannot confirm the offer. This does not automatically mean the offer is fraudulent.
- AI-generated explanations and document reading may be incomplete or incorrect.
- Speech recognition and spoken responses may vary across devices, browsers, and languages.
- A verdict is a preliminary safety check, not an official government decision or financial guarantee.
- Users should independently verify offers through their bank, an official government office, or an official helpline.
- Yojana Mitra does not replace professional financial advice or official verification.

---

## Project

**Yojana Mitra** was built for **Homingo Hack Days** under the theme:

**LLM Apps - Voice is the Interface**

### Our tagline

**"Before you sign, ask Mitra."**

Our goal is to make information about government scheme offers easier to understand and help elderly people make more informed decisions before paying money or signing paperwork.
