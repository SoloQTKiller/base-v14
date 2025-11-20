const Discord = require('discord.js');

module.exports = async (client, interaction) => {

    return interaction.editReply({
        embeds: [
            new Discord.EmbedBuilder()
                .setColor('#FFFFFF')
                .setTitle("⚙ Configurações de Acesso")
                .setDescription(`__ __
                Seja bem-vindo ao painel de configurações de acesso do bot.\n
                Escolha abaixo o sistema que deseja configurar\n
                __ __
            `).setThumbnail(interaction.guild.iconURL({ dynamic: true }))
                .setFooter({ text: "Painel de Acesso", iconURL: interaction.guild.iconURL({ dynamic: true }) })
                .setTimestamp()
        ],
        components: [
            new Discord.ActionRowBuilder().addComponents(
                new Discord.StringSelectMenuBuilder()
                    .setCustomId("acesso/Painel")
                    .setPlaceholder("Selecione o sistema para configurar")
                    .addOptions([
                        {
                            label: "Acesso a Filas Automáticas",
                            description: "Gerencie quem pode configurar Filas Automáticas",
                            emoji: "🎈",
                            value: "acesso/acessoFilas",
                        }
                    ])
            )
        ],
    });
};