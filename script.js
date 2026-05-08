const API_KEY = "INSERT_YOUR_OPENROUTER API KEY HERE";

if (!API_KEY) {
  console.warn("No API key configured.");
}

const button = document.getElementById("generateBtn");
const output = document.getElementById("output");

button.addEventListener("click", generateBriefing);

async function generateBriefing() {

  if (!API_KEY) {
    output.innerText =
      "Please add your OpenRouter API key in script.js";
    return;
  }

  const topic = document.getElementById("topic").value;

  if (!topic.trim()) {
    output.innerText = "Please enter a topic.";
    return;
  }

  output.innerText = "Generating briefing...";

  const prompt = `
Generate a concise 30-second pre-shift briefing.

Rules:
- Use exactly 4 bullet points
- Friendly operational tone
- Easy for a supervisor to read aloud
- No corporate jargon
- Keep it practical and concise
- Avoid political topics, political opinions, or controversial social commentary
- Avoid religious topics, beliefs, or references

Topic:
${topic}
`;

  try {

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",

        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": window.location.href,
          "X-Title": "BriefStandup"
        },

        body: JSON.stringify({

          model: "openai/gpt-3.5-turbo",

          messages: [
            {
              role: "user",
              content: prompt
            }
          ]

        })

      }
    );

    const data = await response.json();

    console.log("FULL API RESPONSE:");
    console.log(data);

    if (data.error) {
      output.innerText =
        "API Error: " + data.error.message;
      return;
    }

    const text =
      data.choices?.[0]?.message?.content;

    output.innerText =
      text || "No response generated.";

  } catch (error) {

    console.error("ERROR:");
    console.error(error);

    output.innerText =
      "Something went wrong generating the briefing.";

  }

}