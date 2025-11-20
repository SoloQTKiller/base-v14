exports.run = async (client, message, args) => {
    if(client.config.server && client.config.server !== message.guild.id) {
        return message.reply("❌ Este comando não pode ser usado neste servidor.");
    }

    if (!message.member.permissions.has('ADMINISTRATOR')) {
        return message.reply("❌ Você precisa ter permissão de **Administrador** para usar este comando.");
    }

    if (args.length === 0) {
        return message.reply(
            "❌ **Uso incorreto!**\n" +
            "**Uso:** `!setname <novo_nome>`\n" +
            "**Exemplo:** `!setname Meu Bot Incrível`"
        );
    }

    const novoNome = args.join(' ');

    if (novoNome.length > 32) {
        return message.reply("❌ O nome não pode ter mais de 32 caracteres!");
    }

    if (novoNome.length < 2) {
        return message.reply("❌ O nome deve ter pelo menos 2 caracteres!");
    }

    try {
        const loadingMessage = await message.channel.send("🔄 **Alterando nome do bot...**");

        await client.user.setUsername(novoNome);
        loadingMessage.edit(`✅ **Nome do bot alterado com successo para:** \`${novoNome}\``);

    } catch (error) {
        console.error("Erro ao alterar nome do bot:", error);
        
        let errorMessage = "❌ Ocorreu um erro ao alterar o nome do bot.";
        
        if (error.code === 50035) {
            errorMessage = "❌ Nome inválido. Verifique se não contém caracteres especiais proibidos.";
        } else if (error.code === 50013) {
            errorMessage = "❌ Não tenho permissão para alterar meu próprio nome.";
        } else if (error.message.includes('rate limit')) {
            errorMessage = "❌ Muitas alterações recentes. Tente novamente em alguns minutos.";
        }
        
        message.channel.send(errorMessage);
    }
}

exports.help = {
    name: "setname",
    aliases: ["botnome"]
}