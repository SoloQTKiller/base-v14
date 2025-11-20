const Discord = require('discord.js');

module.exports = async (client, interaction) => {

    return interaction.editReply({
        embeds: [
            new Discord.EmbedBuilder()
                .setColor('#FFFFFF')
                .setTitle("⚙ Acesso Filas Automáticas")
                .setDescription(`__ __
                Seja bem-vindo ao painel de acesso de filas automáticas do bot.\n
                Escolha abaixo a opção desejada que deseja configurar\n
                __ __
            `).setThumbnail(interaction.guild.iconURL({ dynamic: true }))
                .setFooter({ text: "Acesso Filas Automáticas", iconURL: interaction.guild.iconURL({ dynamic: true }) })
                .setTimestamp()
        ],
        components: [
            new Discord.ActionRowBuilder().addComponents(
                new Discord.ButtonBuilder()
                    .setCustomId("acesso/filasAdicionar")
                    .setLabel("Permitir Acesso")
                    .setStyle(Discord.ButtonStyle.Primary)
                    .setEmoji("✅"),
                new Discord.ButtonBuilder()
                    .setCustomId("acesso/filasRemover")
                    .setLabel("Remover Acesso")
                    .setStyle(Discord.ButtonStyle.Primary)
                    .setEmoji("❌"),
                new Discord.ButtonBuilder()
                    .setCustomId("acesso/voltar")
                    .setLabel("Voltar")
                    .setStyle(Discord.ButtonStyle.Primary)
                    .setEmoji("◀")
            )
        ],
    });
};