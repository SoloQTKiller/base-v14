exports.run = async (client, message, args) => {

    if(client.config.server && client.config.server !== message.guild.id) {
        return message.reply("❌ Este comando não pode ser usado neste servidor.");
    }

    try {
        const initialMessage = await message.channel.send("🔄 **Calculando ping...**");

        const apiPing = initialMessage.createdTimestamp - message.createdTimestamp;

        initialMessage.edit(
            `📡 WebSocket Ping: \`${client.ws.ping}ms\`\n` +
            `⏱️ API Latência: \`${apiPing}ms\``
        );
    } catch (error) {
        console.error("Erro ao executar o comando ping:", error);
        message.channel.send("❌ Ocorreu um erro ao calcular o ping.");
    }
}

exports.help = {
    name: "ping",
    aliases: ["latencia"]
}