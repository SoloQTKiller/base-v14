const Discord = require("discord.js");

module.exports = {
  name: "ping", 
  description: "Veja o ping do bot.",
  type: Discord.ApplicationCommandType.ChatInput,

  run: async (client, interaction) => {
     interaction.reply(`Meu ping é de **${client.ws.ping}ms**.`);
  }
}