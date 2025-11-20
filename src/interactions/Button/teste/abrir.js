const Discord = require("discord.js");

module.exports = async (client, interaction) => {

    try {
        const modal = new Discord.ModalBuilder()
            .setCustomId(`modal_teste_${interaction.id}`)
            .setTitle('Painel de Teste de Seletores');

        const canalSelect = new Discord.LabelBuilder()
            .setLabel('Canal de Logs')
            .setDescription('Selecione o canal para enviar logs.')
            .setChannelSelectMenuComponent(
                new Discord.ChannelSelectMenuBuilder()
                    .setCustomId('teste_canal')
                    .setPlaceholder('Selecione um canal')
                    .addChannelTypes(Discord.ChannelType.GuildText)
                    .setMinValues(1)
                    .setMaxValues(3)
                    .setRequired(true)
            );

        const cargoSelect = new Discord.LabelBuilder()
            .setLabel('Cargo Principal')
            .setDescription('Selecione o cargo principal.')
            .setRoleSelectMenuComponent(
                new Discord.RoleSelectMenuBuilder()
                    .setCustomId('teste_cargo')
                    .setPlaceholder('Selecione um cargo')
                    .setMinValues(1)
                    .setMaxValues(3)
                    .setRequired(true)
            );

        const membroSelect = new Discord.LabelBuilder()
            .setLabel('Membro Responsável')
            .setDescription('Selecione o membro responsável.')
            .setUserSelectMenuComponent(
                new Discord.UserSelectMenuBuilder()
                    .setCustomId('teste_membro')
                    .setPlaceholder('Selecione um membro')
                    .setMinValues(1)
                    .setMaxValues(3)
                    .setRequired(true)
            );

        const simNaoSelect = new Discord.LabelBuilder()
            .setLabel('Ativar Sistema?')
            .setDescription('Deseja ativar este sistema?')
            .setStringSelectMenuComponent(
                new Discord.StringSelectMenuBuilder()
                    .setCustomId('teste_simnao')
                    .setPlaceholder('Escolha uma opção')
                    .setRequired(true)
                    .addOptions(
                        new Discord.StringSelectMenuOptionBuilder()
                            .setLabel('Sim')
                            .setValue('sim')
                            .setEmoji('✅'),
                        new Discord.StringSelectMenuOptionBuilder()
                            .setLabel('Não')
                            .setValue('nao')
                            .setEmoji('❌')
                    )
            );

        modal.addLabelComponents(canalSelect, cargoSelect, membroSelect, simNaoSelect);

        await interaction.showModal(modal);

        const submitted = await interaction.awaitModalSubmit({
            time: 60000,
            filter: i => i.customId === `modal_teste_${interaction.id}`
        }).catch(() => null);

        if (submitted) {
            const canal = submitted.fields.getSelectedChannels('teste_canal').first();
            const cargo = submitted.fields.getSelectedRoles('teste_cargo').first();
            const membro = submitted.fields.getSelectedUsers('teste_membro').first();
            const ativado = submitted.fields.getStringSelectValues('teste_simnao')[0];

            const resposta = `
**Configurações de Teste Salvas!**
> **Canal:** ${canal} (${canal.id})
> **Cargo:** ${cargo} (${cargo.id})
> **Membro:** ${membro} (${membro.id})
> **Ativado:** ${ativado === 'sim' ? 'Sim' : 'Não'}
            `;

            await submitted.reply({
                content: resposta,
                flags: Discord.MessageFlags.Ephemeral
            });
        }

    } catch (error) {
        console.error("Erro ao exibir modal de teste:", error);
        if (!interaction.replied && !interaction.deferred) {
            await interaction.reply({
                content: "Ocorreu um erro ao abrir o modal.",
                flags: Discord.MessageFlags.Ephemeral
            });
        }
    }
};