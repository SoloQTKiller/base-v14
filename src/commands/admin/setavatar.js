const Discord = require("discord.js");

exports.run = async (client, message, args) => {

    if(client.config.server && client.config.server !== message.guild.id) {
        return message.reply("❌ Este comando não pode ser usado neste servidor.");
    }

    if (!message.member.permissions.has(Discord.PermissionFlagsBits.Administrator)) {
        return message.reply("❌ Você precisa ter permissão de **Administrador** para usar este comando.");
    }

    const attachment = message.attachments.first();
    const novoAvatar = attachment ? attachment.url : args[0];

    if (!novoAvatar) {
        return message.reply(
            "❌ **Uso incorreto!**\n" +
            "Você precisa fornecer o link de uma imagem OU enviar uma imagem anexada junto com o comando.\n\n" +
            "**Exemplo 1 (Link):** `!setavatar https://i.imgur.com/link.png`\n" +
            "**Exemplo 2 (Anexo):** Envie a imagem e escreva `!setavatar` no comentário."
        );
    }

    try {
        const loadingMessage = await message.channel.send("🔄 **A alterar o avatar do bot...**");

        await client.user.setAvatar(novoAvatar);
        
        loadingMessage.edit({
            content: null,
            embeds: [
                new Discord.EmbedBuilder()
                    .setColor("#00FF00")
                    .setTitle("✅ Avatar Alterado com successo!")
                    .setDescription("O novo avatar do bot foi definido.")
                    .setImage(novoAvatar)
                    .setTimestamp()
            ]
        });

    } catch (error) {
        console.error("Erro ao alterar o avatar do bot:", error);
        
        let errorMessage = "❌ Ocorreu um erro ao alterar o avatar do bot.";
        
        if (error.code === 50035 || error.message.includes("Invalid Image")) {
            errorMessage = "❌ Link ou ficheiro inválido. Certifique-se de que é uma imagem válida (PNG, JPG, GIF).";
        } else if (error.message.includes('rate limit')) {
            errorMessage = "❌ Muitas alterações recentes. Tente novamente em alguns minutos.";
        }
        
        message.channel.send(errorMessage);
    }
}

exports.help = {
    name: "setavatar",
    aliases: ["botavatar"]
}