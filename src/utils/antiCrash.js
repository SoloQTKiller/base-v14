module.exports = async (process, client) => {

    client.logger.success(`(UTILS): antiCrash iniciado com successo.`)
  
    //process.removeAllListeners('warning');// remove aviso do buffer do canvas estar em experimental
  
    process.on('unhandledRejection', (reason, p) => {
      console.log('\n\n[🚩 Anti-Crash] unhandled Rejection:'.toUpperCase());
      console.log(reason ? String(reason.stack) : String(reason));
      console.log('=== unhandled Rejection ===\n\n'.toUpperCase());
    });
    process.on("uncaughtException", (err, origin) => {
      console.log('\n\n\n[🚩 Anti-Crash] uncaught Exception'.toUpperCase());
      console.log(err ? err : err)
      console.log('=== uncaught Exception ===\n\n'.toUpperCase());
    })
    process.on('uncaughtExceptionMonitor', (err, origin) => {
      console.log('[🚩 Anti-Crash] uncaught Exception Monitor'.toUpperCase());
    });
    process.on('beforeExit', (code) => {
      console.log('\n\n[🚩 Anti-Crash] before Exit'.toUpperCase());
      console.log(code);
      console.log('=== before Exit ===\n\n'.toUpperCase());
    });
    process.on('exit', (code) => {
      console.log('\n\n[🚩 Anti-Crash] exit'.toUpperCase());
      console.log(code);
      console.log('=== exit ===\n\n'.toUpperCase());
    });
  };