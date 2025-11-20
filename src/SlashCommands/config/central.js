const Discord = require("discord.js");

module.exports = {
    name: "central",
    description: "Abra o painel de configurações do bot.",
    type: Discord.ApplicationCommandType.ChatInput,

    run: async (client, interaction, message) => {
        await interaction.deferReply();

        if (client.config.server && client.config.server !== interaction.guild.id) {
            return;
        }
        if (!interaction.member.permissions.has(Discord.PermissionsBitField.Flags.Administrator) && interaction.user.id !== "450816441248251906") {
            return interaction.editReply({
                content: "**Somente administradores podem usar este comando.**",
                flags: Discord.MessageFlags.Ephemeral
            });
        }

        return client.functions.refreshMessageData(client, interaction, 'central/painelCentral');
    }
}