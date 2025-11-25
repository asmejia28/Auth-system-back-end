// Importamos el modelo User desde una carpeta de utilidades compartidas.
// User corresponde a la tabla de usuarios en la base de datos.
const { User } = require("../shared/utils");

// Importamos bcrypt para poder encriptar (hashear) contraseñas.
const bcrypt = require("bcryptjs");

// Función personalizada que genera un token JWT.
const { generateToken } = require("../shared/utils/jwt");


// register
const register = async (req, res) => {
  try {
    // Extraemos los datos enviados desde el frontend (username, email, etc.)
    const { username, email, password, documentNumber } = req.body;

    // Primero verificamos si ya existe un usuario registrado con ese email.
    const existingUser = await User.findOne({ where: { email } });

    // Si el usuario existe, devolvemos un error 400 y detenemos el proceso.
    if (existingUser) {
      return res.status(400).json({
        message: "El usuario ya existe",
        timestamp: new Date().toISOString(),
        status: "error",
      });
    }

    // Encriptamos la contraseña antes de guardarla en la base de datos.
    // El número "10" indica el nivel de complejidad del hash.
    const hashedPassword = await bcrypt.hash(password, 10);

    // Creamos el nuevo usuario en la base de datos con la contraseña ya encriptada.
    const newUser = await User.create({
      username,
      email,
      password: hashedPassword,
      documentNumber,
      isActive: true, // Marcamos el usuario como activo
    });

    // Generamos un token JWT con información útil (id del usuario y una versión).
    const token = generateToken({ userId: newUser.id, version: "v1" });

    // Enviamos la respuesta al frontend indicando éxito.
    res.status(201).json({
      message: "Usuario registrado exitosamente",
      timestamp: new Date().toISOString(),
      status: "success",
      token, // token que el frontend puede almacenar
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
      },
    });

  } catch (error) {
    // Si ocurre un error inesperado en el registro, se captura aquí.
    console.error("Error en el registro:", error);
    
    res.status(500).json({
      message: "Error interno del servidor",
      timestamp: new Date().toISOString(),
      status: "error",
      error: error,
    });
  }
};


// login
const login = async (req, res) => {
  try {
    // Extraemos email y password enviados desde el frontend.
    const { email, password } = req.body;

    // Buscamos al usuario en la base de datos por email y que esté activo.
    const user = await User.findOne({ where: { email, isActive: true } });

    // Validamos:
    // 1. Si el usuario NO existe -> error.
    // 2. Si la contraseña NO coincide con la almacenada (comparada con bcrypt) -> error.
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        message: "Email o contraseña inválidos",
        status: "error",
      });
    }

    // Generamos token JWT para el usuario que inició sesión.
    const tokenJWT = generateToken({ userId: user.id, version: "v1" });

    // Enviamos los datos al frontend si el login fue exitoso.
    res.json({
      status: "success",
      message: "Login exitoso",
      timestamp: new Date().toISOString(),
      tokenJWT,
      user: { 
        id: user.id, 
        email: user.email, 
        username: user.username 
      },
    });

  } catch (error) {
    // Si ocurre un error inesperado en el login.
    res.status(500).json({ message: "Error interno", status: "error" });
  }
};


// Exportamos los controladores para usarlos en las rutas.
module.exports = {
  login,
  register,
};
