const TelegramBot = require('node-telegram-bot-api');
const express = require('express');

const TOKEN = process.env.BOT_TOKEN;
const GAME_URL = 'https://farzam5116.github.io/usdt-mining-empire/';

if (!TOKEN) {
  console.error('ERROR: BOT_TOKEN is missing!');
  process.exit(1);
}

// Web server for Render
const app = express();

app.get('/', (req, res) => {
  res.send('USDT Mining Empire Bot is running!');
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 10000;

app.listen(PORT, () => {
  console.log(`Web server running on port ${PORT}`);
});

// Telegram bot
const bot = new TelegramBot(TOKEN, {
  polling: true
});

console.log('USDT Mining Empire Bot started!');

bot.onText(/^\/start(?:@\w+)?(?:\s|$)/, async (msg) => {
  const chatId = msg.chat.id;
  const firstName = msg.from.first_name || 'Player';

  try {
    await bot.sendMessage(
      chatId,
      `Welcome ${firstName} to USDT Mining Empire! 🚀\n\nYour virtual mining adventure starts here.\n\nOpen the game using the button below.`,
      {
        reply_markup: {
          inline_keyboard: [
            [
              {
                text: '🎮 PLAY GAME',
                web_app: {
                  url: GAME_URL
                }
              }
            ],
            [
              {
                text: 'ℹ️ HELP',
                callback_data: 'help'
              }
            ]
          ]
        }
      }
    );

    console.log(`Start command received from ${chatId}`);
  } catch (error) {
    console.error('Start command error:', error.message);
  }
});

bot.on('callback_query', async (query) => {
  try {
    if (query.data === 'help') {
      await bot.answerCallbackQuery(query.id);

      await bot.sendMessage(
        query.message.chat.id,
        'How to play:\n\n1. Open Play Game.\n2. Collect virtual coins.\n3. Upgrade your virtual miners.\n4. Check VIP membership.'
      );
    }
  } catch (error) {
    console.error('Button error:', error.message);
  }
});

bot.on('polling_error', (error) => {
  console.error('Telegram polling error:', error.message);
});

bot.on('error', (error) => {
  console.error('Bot error:', error.message);
});
