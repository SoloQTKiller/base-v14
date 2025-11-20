const Discord = require('discord.js');

module.exports = async (client, interaction) => {

    if (!await client.functions.hasPermission(client, interaction, 'central')) {
        return interaction.reply({
            content: "❌ **Você não tem permissão para mexer neste sistema**",
            flags: Discord.MessageFlags.Ephemeral
        });
    }

    await interaction.deferReply();
    await interaction.message.delete().catch(() => {});

    await client.functions.refreshMessageData(client, interaction, 'central/painelAcesso');
};