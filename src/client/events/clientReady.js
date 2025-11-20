module.exports = async (client) => {

    client.logger.success(`(READY): ${client.user.tag} iniciado com successo.\n\n`);

    client.user.setPresence({
        activities: [{
            name: 'SoloQTKiller',
            type: 1, 
            url: 'https://www.twitch.tv/soloqtkiller', 
        }],
        status: 'online',
    });
}