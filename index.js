
const { Client, GatewayIntentBits, Events } = require('discord.js');
const { token } = require('./config.json');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once(Events.ClientReady, c => {
  console.log(`✅ Bot is ready as ${c.user.tag}`);
});

client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isCommand()) return;
  
  if (interaction.commandName === 'ping') {
     await interaction.reply("🏓 Pong!");
  }
});

client.login(token);
