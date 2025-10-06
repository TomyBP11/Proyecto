const { Router } = require('express');
const pool = require('./db');
const router = Router();

// Ruta básica para la raíz del servidor
router.get('/', (req, res) => {
  res.send('¡Bienvenido al servidor de la API!');
});

// Ruta de inicio de sesión - CORREGIDA para incluir tipo_usuario
router.post('/auth/login', async (req, res) => {
  const { correo, contrasena } = req.body;

  console.log(`Petición POST recibida con correo: ${correo} y contrasena: ${contrasena}`);

  try {
    // CONSULTA CORREGIDA - incluyendo tipo_usuario
    const [rows] = await pool.query(
      'SELECT id_usuario, nombre, apellido, correo, tipo_usuario FROM usuarios WHERE correo = ? AND contrasena = ?',
      [correo, contrasena]
    );

    console.log('Resultado de la consulta:', rows);

    if (rows.length > 0) {
      console.log('Usuario encontrado:', rows[0]);
      return res.json({
        success: true,
        message: 'Login exitoso',
        user: rows[0],
      });
    } else {
      console.log('Usuario no encontrado');
      return res.json({
        success: false,
        message: 'Credenciales inválidas',
      });
    }
  } catch (error) {
    console.error('Error al procesar la solicitud:', error);
    return res.status(500).json({ success: false, message: 'Error en el servidor' });
  }
});

// NUEVA RUTA PARA OBTENER TODOS LOS USUARIOS - CORREGIDA (sin telefono)
router.get('/usuarios', async (req, res) => {
  try {
    console.log('Solicitando lista de usuarios...');
    
    // CONSULTA CORREGIDA - sin la columna telefono que no existe
    const [rows] = await pool.query(
      'SELECT id_usuario, nombre, apellido, correo, tipo_usuario FROM usuarios ORDER BY id_usuario DESC'
    );

    console.log('Usuarios encontrados:', rows.length);
    console.log('Datos de usuarios:', rows);

    res.json({
      success: true,
      data: rows,
      message: 'Usuarios obtenidos correctamente'
    });
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener los usuarios: ' + error.message
    });
  }
});

// Ruta de registro
router.post('/auth/registro', async (req, res) => {
  const { nombre, apellido, correo, contrasena, tipo_usuario } = req.body;

  try {
    // Verificar si el usuario ya existe
    const [existingUsers] = await pool.query(
      'SELECT id_usuario FROM usuarios WHERE correo = ?',
      [correo]
    );

    if (existingUsers.length > 0) {
      return res.json({
        success: false,
        message: 'El correo ya está registrado'
      });
    }

    // Insertar nuevo usuario
    const [result] = await pool.query(
      'INSERT INTO usuarios (nombre, apellido, correo, contrasena, tipo_usuario) VALUES (?, ?, ?, ?, ?)',
      [nombre, apellido, correo, contrasena, tipo_usuario || 'paciente']
    );

    res.json({
      success: true,
      message: 'Usuario registrado exitosamente',
      user: {
        id_usuario: result.insertId,
        nombre,
        apellido,
        correo,
        tipo_usuario: tipo_usuario || 'paciente'
      }
    });
  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
});

module.exports = router;