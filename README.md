
# Base Bot Discord v14 🤖

Uma base robusta, modular e escalável para o desenvolvimento de bots de Discord utilizando **Discord.js v14**. Este projeto inclui manipuladores avançados para comandos, eventos, interações e integração completa com **MongoDB**.

Desenvolvido por [SoloQTKiller](https://github.com/SoloQTKiller).

## 📋 Funcionalidades

* **Suporte Híbrido de Comandos:**
    * Comandos de Texto (Prefixo).
    * Slash Commands (/).
* **Handler de Interações Avançado:** Suporte automático e organizado para:
    * Botões (`Button`).
    * Menus de Seleção (`SelectMenu`, `ChannelSelectMenu`, `RoleSelectMenu`, `UserSelectMenu`).
    * Modais (`ModalSubmit`).
* **Sistema de Painéis Dinâmicos:** Estrutura para criar mensagens de configuração que se atualizam (ex: Painel Central, Painel de Acesso) sem reenviar mensagens.
* **Base de Dados:** Integração configurada com **Mongoose** (MongoDB) e schemas prontos a usar.
* **Utilitários:**
    * **Anti-Crash:** Previne que o bot se desligue devido a erros não tratados.
    * **Logger Personalizado:** Logs coloridos e formatados com data/hora (fuso horário configurável).
    * **Reload Local Cache:** Sistema para recarregar configurações da base de dados em tempo real.

## 🚀 Instalação

### Pré-requisitos
* [Node.js](https://nodejs.org/) (v16.11.0 ou superior).
* Uma base de dados [MongoDB](https://www.mongodb.com/) (Local ou Atlas).

### Passo a Passo

1.  **Clonar o repositório:**
    ```bash
    git clone [https://github.com/SoloQTKiller/base-v14.git](https://github.com/SoloQTKiller/base-v14.git)
    cd base-v14
    ```

2.  **Instalar as dependências:**
    ```bash
    npm install
    ```

3.  **Configurar o Ambiente:**
    Navegue até à pasta `src/config/` e configure os ficheiros JSON:

    * **`src/config/client.json`**:
        Coloque o token do seu bot aqui.
        ```json
        {
            "token": "O-TEU-TOKEN-AQUI"
        }
        ```

    * **`src/config/config.json`**:
        Configure a conexão com o banco de dados e informações do servidor.
        ```json
        {
            "mongoose": "A-TUA-STRING-DE-CONEXAO-MONGODB",
            "server": "ID-DO-TEU-SERVIDOR-PRINCIPAL",
            "prefix": "!"
        }
        ```

4.  **Iniciar o Bot:**
    ```bash
    node .
    ```
    *Ou para desenvolvimento (se tiveres o nodemon):*
    ```bash
    nodemon .
    ```

## 📂 Estrutura do Projeto

```text
base-v14/
├── src/
│   ├── client/
│   │   └── events/         # Eventos do Discord (ready, messageCreate, interactionCreate)
│   ├── commands/           # Comandos de texto (organizados por subpastas)
│   ├── config/             # Ficheiros de configuração (Token, DB)
│   ├── interactions/       # Handlers de interações (Botões, Modais, SelectMenus)
│   ├── messages/           # Estruturas de mensagens/painéis estáticos ou dinâmicos
│   ├── mongoose/           # Conexão e Schemas do MongoDB
│   ├── SlashCommands/      # Comandos de barra (/)
│   └── utils/              # Funções utilitárias, logger e anti-crash
├── index.js                # Ficheiro principal
└── package.json
```

## 🛠️ Utilização

### Criar um Novo Comando de Texto

Adicione um ficheiro `.js` em `src/commands/pasta/`. Exemplo:

```javascript
exports.run = async (client, message, args) => {
    message.reply("Olá mundo!");
}

exports.help = {
    name: "ola",
    aliases: ["oi"]
}
```

### Criar um Slash Command

Adicione um ficheiro `.js` em `src/SlashCommands/pasta/`. Exemplo:

```javascript
const Discord = require("discord.js");

module.exports = {
    name: "ping",
    description: "Ver a latência",
    type: Discord.ApplicationCommandType.ChatInput,

    run: async (client, interaction) => {
        interaction.reply(`Pong! ${client.ws.ping}ms`);
    }
}
```

### Sistema de Interações (Botões/Menus)

O `customId` define qual ficheiro será executado. O formato padrão é `Categoria/Ação` (ex: `teste/abrir`).

  * **Botões:** `src/interactions/Button/`
  * **SelectMenus:** `src/interactions/SelectMenu/`
  * **Modais:** `src/interactions/ModalSubmit/`

## 📝 Créditos

  * **Autor:** [SoloQTKiller](https://www.google.com/url?sa=E&source=gmail&q=https://github.com/SoloQTKiller)
  * **Licença:** ISC
