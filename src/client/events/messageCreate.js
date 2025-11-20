const Discord = require('discord.js');
const GetMention = (id) => new RegExp(`^<@!?${id}>( |)$`);

module.exports = async (client, message) => {

    try {
        if (message.author.bot == true) return;

        let prefix = client.config.prefix;

        if (message.content.match(GetMention(client.user.id))) {
            message.channel.send(`Olá ${message.author}, meu prefixo é ${prefix}`)
        } else {
            message.content = message.content.toLowerCase(); 
            if (message.content.indexOf(prefix) !== 0) return;
            
            let messageArray = message.content.split(" ");
            let cmd = messageArray[0];
            let args = messageArray.slice(1);
            let cmdFile = client.commands.get(cmd.slice(prefix.length)) || client.commands.get(client.aliases.get(cmd.slice(prefix.length)));

            if (cmdFile) {
                return cmdFile.run(client, message, args)
            }
        }
    } catch (err) {
        client.logger.error(`Erro em messageCreate: ${err}`);
    }
}