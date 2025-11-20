const Discord = require('discord.js');

module.exports = async (client, interaction) => {

    return interaction.editReply({
        embeds: [
            new Discord.EmbedBuilder()
                .setColor('#FFFFFF')
                .setTitle("⚙ Painel de Configurações")
                .setDescription(`__ __
                Seja bem-vindo ao painel de configurações do bot.\n
                Escolha abaixo o sistema que deseja configurar\n
                __ __
            `).setThumbnail(interaction.guild.iconURL({ dynamic: true }))
                .setFooter({ text: "Painel de Configurações", iconURL: interaction.guild.iconURL({ dynamic: true }) })
                .setTimestamp()
        ],
        components: [
            new Discord.ActionRowBuilder().addComponents(
                new Discord.StringSelectMenuBuilder()
                    .setCustomId("config/Painel")
                    .setPlaceholder("Selecione o sistema para configurar")
                    .addOptions([
                        {
                            label: "Configurar Acesso",
                            description: "Gerenciar permissões de acesso às configurações (Apenas Dono)",
                            emoji: "👑",
                            value: "config/acesso"
                        }
                    ])
            )
        ],
    });
};