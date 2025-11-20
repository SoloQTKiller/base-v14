const moment = require('moment-timezone');

module.exports = {
    async success(content) {
        console.log(`[${moment().tz("America/Sao_Paulo").format("DD/MM HH:mm")} - successo ✅] ` + content);
    },
    async error(content) {
        console.log(`[${moment().tz("America/Sao_Paulo").format("DD/MM HH:mm")} - Error ❌] ` + content);
    },
    async warn(content) {
        console.log(`[${moment().tz("America/Sao_Paulo").format("DD/MM HH:mm")} - Aviso ⚠️ ] ` + content);
    },
    async info(content) {
        console.log(`[${moment().tz("America/Sao_Paulo").format("DD/MM HH:mm")} - Info ℹ️ ] ` + content);
    },
};
