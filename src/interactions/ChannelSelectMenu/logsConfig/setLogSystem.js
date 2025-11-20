const Discord   = require('discord.js');

module.exports = async (client, interaction) => {

    if (!await client.functions.hasPermission(client, interaction, 'logs')) {
                return interaction.reply({
                    content: "❌ **Você não tem permissão para mexer neste sistema**",
                    flags: Discord.MessageFlags.Ephemeral
                });
            }

    let dbGuild = await client.database.guilds.findOne({ _id: interaction.guild.id });
    if (!dbGuild) {
        await client.database.guilds.create({ _id: interaction.guild.id });
        dbGuild = await client.database.guilds.findOne({ _id: interaction.guild.id });
    }

    dbGuild.logs.system = interaction.values[0];
    await dbGuild.save();
    await client.reloadConfigs();

    await client.functions.refreshMessageData(client, interaction, 'painelLogs');
}