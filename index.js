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
  console.log("BOT LIGADO 🔥");
});
client.on("guildMemberAdd", async (member) => {
  const cargo = member.guild.roles.cache.get("1490609506344898582");
  if (cargo) {
    await member.roles.add(cargo);
  }
  await axios.post(WEBHOOK, {
    username: "haw",
    avatar_url: "https://i.ibb.co/3mxnpYC3/aw.jpg",
    content: `Bem-Vindo! <@${member.user.id}>
É um prazer ter você aqui no servidor!
<a:cruz:1490610128045740072> | Informações
As informações importantes sobre o servidor e os chats
estão disponíveis logo abaixo no rodapé.
<a:cruz:1490610128045740072> | Leia as Regras!
Para termos uma boa comunidade, pedimos que leiam e
respeitem as regras`
  });
});
client.login(TOKEN);

