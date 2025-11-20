const Discord = require('discord.js');

module.exports = async (client, interaction) => {
    const selectedValue = interaction.values[0];

    const customIdParts = selectedValue.split('/'); 
    if (customIdParts.length < 2) {
        return interaction.reply({ content: "Erro: Configuração inválida.", flags: Discord.MessageFlags.Ephemeral });
    }

    try {
        const handler = require(`./painelOptions/${customIdParts[1]}.js`); 
        await handler(client, interaction);
    } catch (error) {
        client.logger.error(`Erro ao carregar o SelectMenu para ${selectedValue}:`, error);
        return interaction.reply({ content: "Erro ao carregar a configuração.", flags: Discord.MessageFlags.Ephemeral });
    }
};
