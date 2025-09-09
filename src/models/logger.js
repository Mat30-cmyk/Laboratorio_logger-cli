const chalk = require("chalk");

module.exports = {
  // Mensaje normal
  log: (msg) => {
    console.log(chalk.white(msg));
  },

  // Mensaje informativo
  info: (msg) => {
    console.log(chalk.blue(`[INFO] ${msg}`));
  },

  // Advertencia
  warn: (msg) => {
    console.warn(chalk.yellow(`[ADVERTENCIA] ${msg}`));
  },

  // Error
  error: (msg) => {
    console.error(chalk.red(`[ERROR] ${msg}`));
  },

  // Éxito
  success: (msg) => {
    console.log(chalk.green(`[✔] ${msg}`));
  },

  // Mostrar tablas
  table: (data) => {
    console.table(data);
  },

  // Medir tiempos
  time: (label) => {
    console.time(chalk.cyan(label));
  },

  timeEnd: (label) => {
    console.timeEnd(chalk.cyan(label));
  }
};