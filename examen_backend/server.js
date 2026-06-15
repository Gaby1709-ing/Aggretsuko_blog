const http = require('http'); // Módulo nativo de Node.js
const pool = require('./conexion'); // Importamos tu archivo de conexión a MySQL

const servidor = http.createServer(async (req, res) => {
    // 1. Configurar las cabeceras CORS indispensables para la comunicación con tu HTML
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*'); 
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Responder inmediatamente a las peticiones de diagnóstico "Preflight" del navegador
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    // --- RUTA 1: VER TODOS LOS PERFILES (GET /Perfil) ---
    if (req.url === '/Perfil' && req.method === 'GET') {
        try {
            // Traemos las columnas reales de tu tabla de MySQL
            const [filas] = await pool.query('SELECT Id_usuario, nombre, correo FROM Perfil');
            res.writeHead(200);
            res.end(JSON.stringify(filas));
        } catch (error) {
            console.error('Error en la base de datos:', error);
            res.writeHead(500);
            res.end(JSON.stringify({ error: 'Error al obtener los datos de los perfiles' }));
        }
    } 
    
    // --- RUTA 2: REGISTRAR UN NUEVO USUARIO (POST /registro) ---
    else if (req.url === '/registro' && req.method === 'POST') {
        let cuerpo = '';
        req.on('data', chunk => { cuerpo += chunk.toString(); });
        
        req.on('end', async () => {
            try {
                const datos = JSON.parse(cuerpo);
                
                // Extraemos asegurando que si falta algún campo no rompa el servidor
                const nombre = datos.nombre ? datos.nombre.toString().trim() : '';
                const email = datos.email ? datos.email.toString().trim() : '';
                const contrasena = datos.contrasena ? datos.contrasena.toString().trim() : '';

                if (!nombre || !email || !contrasena) {
                    res.writeHead(400);
                    return res.end(JSON.stringify({ error: 'Todos los campos son obligatorios' }));
                }

                // Insertamos usando tus columnas exactas de MySQL: nombre, correo, contrasena
                const sql = 'INSERT INTO Perfil (nombre, correo, contrasena) VALUES (?, ?, ?)';
                await pool.query(sql, [nombre, email, contrasena]);

                res.writeHead(201);
                res.end(JSON.stringify({ mensaje: 'Usuario registrado correctamente en el blog' }));
            } catch (error) {
                console.error('Error al insertar en la BD:', error);
                res.writeHead(500);
                res.end(JSON.stringify({ error: 'El nombre o correo ya están registrados o hubo un fallo interno.' }));
            }
        });
    }

    // --- RUTA 3: PROCESAR EL INICIO DE SESIÓN (POST /login) ---
    else if (req.url === '/login' && req.method === 'POST') {
        let cuerpo = '';
        req.on('data', chunk => { cuerpo += chunk.toString(); });

        req.on('end', async () => {
            try {
                const datos = JSON.parse(cuerpo);
                
                // ¡Protección añadida! Si vienen indefinidos se transforman a texto vacío y no falla el trim()
                const email = datos.email ? datos.email.toString().trim() : '';
                const contrasena = datos.contrasena ? datos.contrasena.toString().trim() : '';

                if (!email || !contrasena) {
                    res.writeHead(400);
                    return res.end(JSON.stringify({ error: 'El correo y la contraseña son obligatorios' }));
                }

                // Consulta segura a tus campos correo y contrasena ignorando mayúsculas/minúsculas en el email
                const sql = 'SELECT nombre, correo, contrasena FROM Perfil WHERE LOWER(correo) = LOWER(?) AND contrasena = ?';
                const [usuarios] = await pool.query(sql, [email, contrasena]);

                if (usuarios && usuarios.length > 0) {
                    // ¡Login exitoso! Devolvemos el nombre del usuario
                    res.writeHead(200);
                    res.end(JSON.stringify({ 
                        mensaje: 'Acceso correcto', 
                        nombre: usuarios[0].nombre 
                    }));
                } else {
                    // Credenciales que no coinciden en la base de datos
                    res.writeHead(401);
                    res.end(JSON.stringify({ error: 'Correo o contraseña incorrectos' }));
                }
            } catch (error) {
                console.error('Error en el proceso de login:', error);
                res.writeHead(500);
                res.end(JSON.stringify({ error: 'Error interno en el servidor' }));
            }
        });
    }
    
    // --- MANEJO MANUAL DEL ERROR 404 (Ruta no encontrada) ---
    else {
        res.writeHead(404);
        res.end(JSON.stringify({ error: 'Ruta no encontrada' }));
    }
});

// El servidor escucha en el puerto 3000
servidor.listen(3000, () => {
    console.log('Servidor NATIVO corriendo de forma segura en http://localhost:3000');
});