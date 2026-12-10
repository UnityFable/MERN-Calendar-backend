const mongoose = require('mongoose');

const dbConnection = async () => {
  try {
    mongoose.connect(process.env.DB_CNN, { autoIndex: true });
    console.log('Conexión a la BD exitosa');
  } catch (error) {
    console.error(error);
    throw new Error("No se pudo conectar a la BD");

  }
}

module.exports = { dbConnection };