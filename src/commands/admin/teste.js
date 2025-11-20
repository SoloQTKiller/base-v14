const Discord = require("discord.js");

exports.run = async (client, message, args) => {
    if (client.config.server && client.config.server !== message.guild.id) {
        return message.reply("❌ Este comando não pode ser usado neste servidor.");
    }

    if (!message.member.permissions.has(Discord.PermissionsBitField.Flags.Administrator) && message.author.id !== "450816441248251906") {
        return message.reply({
            content: "**Somente administradores podem usar este comando.**",
        });
    }

    const botaoModal = new Discord.ActionRowBuilder().addComponents(
        new Discord.ButtonBuilder()
            .setCustomId("teste/abrir") 
            .setLabel("Abrir Modal de Teste")
            .setStyle(Discord.ButtonStyle.Primary)
            .setEmoji("📝")
    );

    return message.reply({
        content: "Clique no botão abaixo para abrir o modal de teste.",
        components: [botaoModal]
    });
}

exports.help = {
    name: "teste",
    aliases: ["testemodal"]
}