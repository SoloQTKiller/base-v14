const Discord = require('discord.js');

module.exports = async (client, interaction) => {
    if (interaction.user.id !== interaction.guild.ownerId) {
        return interaction.reply({
            content: "❌ Apenas o dono do servidor pode aceder a esta configuração.",
            flags: Discord.MessageFlags.Ephemeral
        });
    }
    
    await interaction.deferReply();
    await interaction.message.delete().catch(() => {});
    await client.functions.refreshMessageData(client, interaction, 'central/painelAcesso');
}