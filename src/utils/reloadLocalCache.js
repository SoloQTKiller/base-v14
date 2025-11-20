const { Collection } = require('discord.js');
const moment = require("moment-timezone");

module.exports = async function (client) {
    if (!client.localCache) client.localCache = {};


    client.reloadConfigs = async function () {
        console.log(`[${moment().tz("America/Sao_Paulo").format("DD/MM HH:mm")} - Local Cache 🔰] Carregando configurações...`);

        let dbGuild = await client.database.guilds.findOne({ _id: client.config.server });

        if (!dbGuild) {
            console.log(`[${moment().tz("America/Sao_Paulo").format("DD/MM HH:mm")} - Local Cache 🔰] Guild não encontrada, criando...`);
            dbGuild = await client.database.guilds.create({ _id: client.config.server });
        }

        if (!client.configs) client.configs = {};

        client.configs = {
            logs: dbGuild.logs
        };

        console.log(`[${moment().tz("America/Sao_Paulo").format("DD/MM HH:mm")} - Local Cache 🔰] Configurações carregadas com successo.`);
    };

    await new Promise(resolve => setTimeout(resolve, 2000));
    await client.reloadConfigs();
};