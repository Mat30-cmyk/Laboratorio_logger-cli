// Importamos módulos necesarios
const readline = require('readline'); // Para entrada y salida en consola
const logger = require('./models/logger'); // Módulo personalizado para logs
const fs = require('fs'); // Para leer y escribir archivos

// Inicializamos el array de usuarios
let usuarios = [];

// Intentamos cargar la base de datos de usuarios desde un archivo JSON
try {
    const data = fs.readFileSync(__dirname + '/usuarios.json', 'utf8');
    usuarios = JSON.parse(data);
} catch (error) {
    logger.error('[ERROR] No se pudo leer el archivo usuarios.json: ' + error.message);
    process.exit(1); // Finalizamos el programa si falla
}

// Configuramos la interfaz para leer desde consola
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Mensaje inicial
logger.log('\n=== Bienvenido al Sistema de Acceso ===');

// Función principal del menú
function Menu() {
    logger.log('\nSelecciona una opción:');
    logger.log('1. Iniciar Sesión');
    logger.log('2. Registrarse');
    logger.log('3. Salir');

    rl.question('👉 Ingresa el número de la opción: ', (opcion) => {
        switch (opcion) {
            case '1': solicitarCredenciales(); break;
            case '2': agregarUsuario(); break;
            case '3':
                logger.log('Hasta luego!');
                rl.close();
                break;
            default:
                logger.log('Opción inválida. Intenta de nuevo.');
                Menu();
                break;
        }
    });
}

// Función para validar el ingreso
function solicitarCredenciales() {
    // Mostrar usuarios (solo id y nombre)
    logger.log('--- USUARIOS DEL SISTEMA ---');
    logger.table(usuarios.map(u => ({ id: u.id, nombre: u.nombre })));

    rl.question('Por favor, ingresa tu nombre de usuario: ', (nombreUsuario) => {
        const usuarioEncontrado = usuarios.find(
            user => user.nombre.toLowerCase() === nombreUsuario.toLowerCase()
        );

        if (!usuarioEncontrado) {
            logger.error(`\n[ERROR DE ACCESO] El usuario "${nombreUsuario}" no fue encontrado.`);
            rl.close();
            return;
        }

        rl.question('Ingresa tu contraseña: ', (contrasenaIngresada) => {
            if (contrasenaIngresada !== usuarioEncontrado.contrasena) {
                logger.warn(`\n[ADVERTENCIA] Contraseña incorrecta para el usuario "${usuarioEncontrado.nombre}".`);
                rl.close();
                return;
            }

            if (usuarioEncontrado.estado === 'inactivo') {
                logger.error(`\n[ERROR DE ACCESO] La cuenta de "${usuarioEncontrado.nombre}" está inactiva.`);
                rl.close();
                return;
            }

            logger.success(`\n¡Acceso exitoso, bienvenido ${usuarioEncontrado.nombre}! Tu rol es: ${usuarioEncontrado.rol}`);

            if (usuarioEncontrado.rol === 'admin') {
                logger.warn('[ADVERTENCIA] Has iniciado sesión como administrador. Los cambios serán registrados.');
            }

            // Simular carga de datos
            logger.time('Carga de datos del perfil');
            setTimeout(() => {
                logger.log('[PROCESO] Datos cargados. Puedes acceder al panel de control.');
                logger.timeEnd('Carga de datos del perfil');

                logger.log('\n=== Sesión finalizada ===');
                rl.close();
            }, 1500);
        });
    });
}

// Función para registrar un nuevo usuario
function agregarUsuario() {
    logger.log('\n=== Registro de nuevo usuario ===');

    rl.question('👉 Ingresa un nombre de usuario: ', (nombre) => {
        const existe = usuarios.find(u => u.nombre.toLowerCase() === nombre.toLowerCase());
        if (existe) {
            logger.error(`[ERROR] El usuario "${nombre}" ya existe.`);
            return Menu();
        }

        rl.question('👉 Ingresa una contraseña: ', (contrasena) => {
            rl.question('👉 Ingresa el rol (admin/user/lector): ', (rol) => {
                rl.question('👉 Ingresa el estado (activo/inactivo): ', (estado) => {

                    const nuevoId = usuarios.length > 0
                        ? Math.max(...usuarios.map(u => u.id)) + 1
                        : 1;

                    const nuevoUsuario = {
                        id: nuevoId,
                        nombre,
                        contrasena,
                        rol: rol || 'user',
                        estado: estado || 'activo'
                    };

                    usuarios.push(nuevoUsuario);
                    fs.writeFileSync('usuarios.json', JSON.stringify(usuarios, null, 2));

                    logger.success(`\n✅ Usuario "${nombre}" agregado correctamente con ID ${nuevoId}`);
                    Menu();
                });
            });
        });
    });
}

// Iniciar el sistema
Menu();