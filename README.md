# BriefStandup

BriefStandup is a lightweight AI-assisted pre-shift briefing generator designed for operational teams.

Managers enter a topic, and the app generates a concise 30-second standup briefing with workplace-safe bullet points that are easy to read aloud during team huddles, pre-shift meetings, or operational briefings.

Built as a lightweight frontend-only project using HTML, CSS, JavaScript, and OpenRouter AI integration.

---

## Features

- Generate concise operational briefings
- Frontline-friendly language
- Workplace-safe AI guardrails
- Lightweight static architecture
- No backend required
- Fast setup and deployment
- GitHub Pages compatible

---

## Example Use Cases

- Cybersecurity reminders
- Heat safety briefings
- Guest service reminders
- Operational awareness
- Team standups
- Safety moments
- Daily leadership huddles

---

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- OpenRouter API
- GPT-3.5 Turbo

---

## Setup

### 1. Clone or Download

Download the repository files or clone the repo locally.

---

### 2. Create an OpenRouter API Key

Create a free API key at:

https://openrouter.ai

---

### 3. Add Your API Key

Open `script.js`

Replace:

```javascript
const API_KEY = "";
```

with:

```javascript
const API_KEY = "your-api-key-here";
```

---

### 4. Run The App

Open:

```text
index.html
```

in your browser.

---

## Design Philosophy

BriefStandup was intentionally designed as a lightweight operational tool.

The goal was not to create another bloated AI platform, but rather a fast and simple utility that reflects real-world operational communication needs:

- Quick daily standups
- Low-friction usage
- Readability under time pressure
- Minimal technical overhead
- Adaptability for frontline environments

---

## Notes

- API keys should never be committed publicly
- Public repo version ships without a configured API key
- AI outputs include workplace-safe restrictions against political and religious topics

---

## Future Improvements

Potential future enhancements include:

- Spanish-language mode
- Copy-to-clipboard button
- Printable briefing cards
- Offline fallback templates
- Briefing history
- Saved categories
- Supervisor notes
- Timing/reading estimates

---

## License

MIT
