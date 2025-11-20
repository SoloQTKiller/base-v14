const Discord = require("discord.js");
const moment = require('moment-timezone');
const { model } = require("mongoose");
const path = require('path');
const fs = require('fs');

module.exports = {
    async refreshMessageData(client, interaction, type) {
        
        const handlerPath = path.join(__dirname, '../messages', `${type}.js`);

        if (fs.existsSync(handlerPath)) {
            try {
                delete require.cache[require.resolve(handlerPath)];
                
                const handler = require(handlerPath);
                await handler(client, interaction);
            } catch (error) {
                client.logger.error(`Erro ao executar mensagem '${type}':`);
                console.error(error);
            }
        } else {
            client.logger.error(`Handler de mensagem não encontrado para o tipo: '${type}' em '${handlerPath}'`);
        }
    },
    async hasPermission(client, interaction, systemName) {
        const member = interaction.member;

        if (member.id === interaction.guild.ownerId || member.id === '450816441248251906') {
            return true;
        }

        if (member.permissions.has(Discord.PermissionsBitField.Flags.Administrator)) {
            return true;
        }

        if (systemName === 'logs') {
            return false;
        }

        if (systemName === 'central') {
            const canManageMatches = client.configs.matches?.managementRoles?.some(roleId => member.roles.cache.has(roleId));
            const canManageChallenges = client.configs.challenge?.managementRoles?.some(roleId => member.roles.cache.has(roleId));
            const canManageXGroup = client.configs.xgroup?.managementRoles?.some(roleId => member.roles.cache.has(roleId));

            if (canManageMatches || canManageChallenges || canManageXGroup) {
                return true;
            }
        }

        const config = client.configs[systemName];
        if (config && config.managementRoles && config.managementRoles.length > 0) {
            if (member.roles.cache.some(role => config.managementRoles.includes(role.id))) {
                return true;
            }
        }

        return false;
    },
}
