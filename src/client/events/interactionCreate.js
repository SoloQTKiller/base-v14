const path = require('path');

module.exports = async (client, interaction) => {
  if (interaction.isButton()) {
    if (interaction.customId.includes('-')) return;
    await runInteraction(client, interaction, 'Button');
  }
  else if (interaction.isModalSubmit()) {
    await runInteraction(client, interaction, 'ModalSubmit');
  }
  else if(interaction.isChannelSelectMenu()) {
    await runInteraction(client, interaction, 'ChannelSelectMenu');
  }
  else if(interaction.isRoleSelectMenu()) {
    await runInteraction(client, interaction, 'RoleSelectMenu');
  }
  else if (interaction.isCommand()) {
    await runSlashCommand(client, interaction);
  } 
  else if (interaction.isStringSelectMenu()) {
    //console.log(interaction);
    await runInteraction(client, interaction, 'SelectMenu');
  }
  else {
    console.log('Tipo de interação não reconhecido:', interaction);
  }
};

const runInteraction = async (client, interaction, type) => {
    const customIdParts = interaction.customId ? interaction.customId.split('/') : interaction.commandName.split('/');
    
    const category = customIdParts[0]; 
    const action = customIdParts[1];    

    //client.logger.info(`${type} - ${category} - ${action} - (${customIdParts})`);

    const handlerPath = path.join(__dirname, `../../interactions/${type}/${category}/${action}.js`);
  
    try {
      const handler = require(handlerPath);
      await handler(client, interaction);
    } catch (error) {
      console.error(`Handler de ${type} não encontrado para ${interaction.customId || interaction.commandName}:`, error);
    }
  };

const runSlashCommand = async (client, interaction) => {
  const command = client.slashCommands.get(interaction.commandName);
  
  if (!command) return;

  try {
    await command.run(client, interaction);
  } catch (error) {
    console.error(`Erro ao executar o comando ${interaction.commandName}:`, error);
  }

}