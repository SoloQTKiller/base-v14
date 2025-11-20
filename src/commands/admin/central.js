const Discord = require("discord.js");

exports.run = async (client, message, args) => {
    if (client.config.server && client.config.server !== message.guild.id) {
        return;
    }

    if (!message.member.permissions.has(Discord.PermissionsBitField.Flags.Administrator) && message.author.id !== "450816441248251906") {
        return message.reply({
            content: "**Somente administradores podem usar este comando.**",
        });
    }

    return message.reply({
        embeds: [painelEmbed],
        components: [painelComponents]
    });
}

exports.help = {
    name: "central",
    aliases: ["painel"]
}