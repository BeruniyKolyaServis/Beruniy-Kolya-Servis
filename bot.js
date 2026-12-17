const TelegramBot = require("node-telegram-bot-api");

const BOT_TOKEN = process.env.BOT_TOKEN;
const ADMIN_IDS = (process.env.ADMIN_IDS || "")
  .split(",")
  .map(id => id.trim())
  .filter(Boolean);
const MINI_APP_URL = process.env.MINI_APP_URL;

const API_URL = process.env.API_URL || "http://localhost:3000";

const bot = new TelegramBot(BOT_TOKEN, { polling: true });

bot.onText(/\/start/, async (msg) => {
  // Usta bazaga qo‘shiladi...
  //
  Qolgan mantiq avvalgidek qoladi.
});
