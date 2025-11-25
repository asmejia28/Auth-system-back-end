// Importa los tipos de datos de Sequelize
const { DataTypes } = require("sequelize");
// Importa la conexión a la base de datos
const { sequelize } = require("../../config/database");

// Define el modelo User (representa la tabla "Users")
const User = sequelize.define("User", {
  id: { 
    type: DataTypes.INTEGER, 
    primaryKey: true, 
    autoIncrement: true 
  }, // ID único del usuario

  documentNumber: { 
    type: DataTypes.STRING(20), 
    unique: true 
  }, // Documento (no puede repetirse)

  email: { 
    type: DataTypes.STRING(100), 
    unique: true 
  }, // Correo único

  password: { 
    type: DataTypes.STRING(255) 
  }, // Contraseña encriptada

  username: { 
    type: DataTypes.STRING(50) 
  }, // Nombre de usuario

  isActive: { 
    type: DataTypes.BOOLEAN, 
    defaultValue: true 
  }, // Estado activo/inactivo
});

// Exporta el modelo para usarlo en otros archivos
module.exports = User;
