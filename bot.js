const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const TOKEN = process.env.BOT_TOKEN;
const GAME_URL = "https://farzam5116.github.io/usdt-mining-empire/";

app.get("/", (req, res) => {
  res.send("USDT Mining Empire Bot is running!");
});

async function telegram(method, data = {}) {
  const response = await fetch(
    `https://api.telegram.org/bot${TOKEN}/${method}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    }
  );

  return response.json();
}

async function startBot() {
  let offset = 0;

  console.log("USDT Mining Empire Bot started");

  while (true) {
    try {
      const result = await telegram("getUpdates", {
        offset,
        timeout: 30
      });

      if (!result.ok) {
        await new Promise(resolve => setTimeout(resolve, 5000));
        continue;
      }

      for (const update of result.result) {
        offset = update.update_id + 1;

        const message = update.message;
        if (!message || !message.text) continue;

        if (message.text.startsWith("/start")) {
          await telegram("sendMessage", {
            chat_id: message.chat.id,
            text:
              "Welcome to USDT Mining Empire!\n\n" +
              "Your virtual mining adventure starts here.\n\n" +
              "Tap below to play:",
            reply_markup: {
              inline_keyboard: [[
                {
                  text: "🎮 PLAY GAME",
                  url: GAME_URL
                }
              ]]
            }
          });
        }
      }
    } catch (error) {
      console.log("Bot connection error:", error.message);
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);

  if (TOKEN) {
    startBot();
  } else {
    console.log("BOT_TOKEN is not configured");
  }
});
