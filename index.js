const fs = require('fs');
const path = require('path');
const Discord = require('discord.js');
const { Client, GatewayIntentBits, REST, Routes } = require('discord.js');

const client = new Client({
    intents: Object.keys(GatewayIntentBits).map((a) => {
        return GatewayIntentBits[a]
    }),
});

const logger = require('./src/utils/logger');
client.config = require('./src/config/config.json');
require('./src/utils/reloadLocalCache')(client);

client.localCache = {};

client.messages = new Discord.Collection();
client.slashCommands = new Discord.Collection();
client.commands = new Discord.Collection();
client.aliases = new Discord.Collection();
client.database = {};
client.logger = logger;

client.functions = require('./src/utils/functions');

require('./src/utils/antiCrash')(process, client);
require('./src/mongoose/index').start(client);

const messagesPath = path.join(__dirname, 'src', 'messages');

if (!fs.existsSync(messagesPath)) {
    fs.mkdirSync(messagesPath, { recursive: true });
}

fs.readdir(messagesPath, (error, folders) => {
    if (error) return logger.error(`(MENSAGENS): ${error}`);
    
    folders.forEach(subfolder => {
        const subfolderPath = path.join(messagesPath, subfolder);
        
        fs.readdir(subfolderPath, (error, files) => {
            if (error) return logger.error(`(MENSAGENS): ${error}`);
            
            logger.success(`(MENSAGENS): Foram carregados ${files.length} handlers na pasta ${subfolder}`);
            
            files.forEach(file => {
                if (!file.endsWith('.js')) return;
                
                const filePath = path.join(subfolderPath, file);
                const handler = require(filePath);
                const handlerName = file.split('.')[0]; 
                
                if (typeof handler !== 'function') {
                    logger.warn(`(MENSAGENS): O ficheiro ${file} na pasta ${subfolder} não exporta uma função.`);
                    return;
                }

                client.messages.set(`${subfolder}/${handlerName}`, handler);
            });
        });
    });
});

const SlashsArray = [];

const slashCommandsPath = path.join(__dirname, 'src', 'SlashCommands');
fs.readdir(slashCommandsPath, (error, folders) => {
  if (error) return logger.error(error);
  folders.forEach(subfolder => {
    const subfolderPath = path.join(slashCommandsPath, subfolder);
    fs.readdir(subfolderPath, (error, files) => {
      if (error) return logger.error(error);
      logger.success(`(SLASHCOMMANDS): Foram carregados ${files.length} SlashCommands na pasta ${subfolder}`);
      files.forEach(file => {
        if (!file.endsWith('.js')) return;
        const filePath = path.join(subfolderPath, file);
        const command = require(filePath);
        if (!command?.name) return;
        client.slashCommands.set(command.name, command);
        SlashsArray.push(command);
      });
    });
  });
});

client.on("clientReady", async () => {
  client.guilds.cache.forEach(guild => guild.commands.set(SlashsArray))
});

fs.readdir(`./src/commands`, (error, folder) => {
    folder.forEach(subfolder => {
        fs.readdir(`./src/commands/${subfolder}/`, (err, files) => {
            if (err) return logger.error(err);
            logger.success(`(COMANDOS): Foram carregados ${files.length} comandos na pasta ${subfolder}`)

            files.forEach((files) => {
                const props = require(`./src/commands/${subfolder}/${files}`);
                client.commands.set(props.help.name, props);
                props.help.aliases.forEach((alias) => {
                    client.aliases.set(alias, props.help.name);
                });
            });
        });
    })
});


fs.readdir('./src/client/events/', (err, files) => {
    if (err) return logger.error(err);
    files.forEach((file) => {
        const event = require(`./src/client/events/${file}`);
        let eventName = file.split(".")[0];
        client.on(eventName, event.bind(null, client));
        delete require.cache[require.resolve(`./src/client/events/${file}`)];
        //logger.success(`(EVENTOS): ${eventName} foi carregado.`);
    });
    logger.success(`(EVENTOS): Foram carregados ${files.length} eventos.`)
});

const token = require('./src/config/client.json').token;

client.login(token).then(() => {
    logger.success(`(BOT): Index iniciada com successo.`);
});