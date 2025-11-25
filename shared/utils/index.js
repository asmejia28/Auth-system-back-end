const { sequelize } = require('../../config/database');

// Importamos el modelo User que previamente definimos.
// Es necesario importarlo para que sequelize lo registre internamente y pueda sincronizarlo.
const User = require('./User');

// Función que sincroniza los modelos con la base de datos.
// La hacemos asíncrona porque 'sequelize.sync()' devuelve una promesa.
const syncModels = async () => {
  try {
    // Llamamos a 'sequelize.sync()' para crear las tablas en la base de datos
    await sequelize.sync();

    // Si todo sale bien, mostramos un mensaje indicando que la sincronización fue exitosa.
    console.log('Modelos sincronizados con la base de datos');
  } catch (error) {
    // Si ocurre algún error durante la sincronización (problemas de conexión,
    // errores en el modelo, permisos en la BD, etc.) se captura aquí.
    console.error('Error al sincronizar modelos:', error);
  }
};

// Exportamos tanto el modelo User como la función syncModels, para que puedan ser utilizados en otros archivos del proyecto.
module.exports = {
  User,
  syncModels
};
