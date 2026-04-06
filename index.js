const { Client, GatewayIntentBits } = require("discord.js");
const axios = require("axios");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

const TOKEN = process.env.TOKEN;
const WEBHOOK = process.env.WEBHOOK;

client.on("ready", () => {
  console.log("BOT LIGADO PORRA 🔥");
});

client.on("guildMemberAdd", async (member) => {
  await axios.post(WEBHOOK, {
    username: "Sistema",
    avatar_url: "https://i.imgur.com/4M34hi2.png",
    content: `🔥 Bem-vindo ${member.user.username}!`
  });
});

client.login(TOKEN);
