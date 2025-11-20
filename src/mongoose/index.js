const mongoose = require("mongoose");

module.exports = {
    start(client) {
        try {
            mongoose.connect(client.config.mongoose, {
                serverSelectionTimeoutMS: 60000,
                socketTimeoutMS: 45000,
            }).then(() => {
                client.logger.success(`(MONGODB): Conectado ao Banco de Dados.`);
            });

            client.database.guilds = require('./schemas/Guild.js');


        } catch (err) {
            if (err) {
                return client.logger.console.error(`(MONGODB): Erro ao se conectar ao Banco de Dados. \n${err}`);
            }
        }
    },
};
