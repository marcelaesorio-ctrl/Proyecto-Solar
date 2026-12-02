# API REST - Usuarios, autenticación y productos/servicios (Node.js + Express + MongoDB)

Actividad GA4-220501096-AA1 · Evidencia EV01 (API del proyecto)

## 1. Preparar el ambiente
1. **Node.js** (LTS) -> https://nodejs.org  (incluye npm). Verifica con:  `node -v`  y  `npm -v`
2. **Visual Studio Code** -> https://code.visualstudio.com
3. **MongoDB Community Server** -> https://www.mongodb.com/try/download/community
   - En Windows, instálalo como servicio ("Install MongoDB as a Service") y deja marcado **MongoDB Compass** (interfaz gráfica para ver la base de datos).
   - Alternativa sin instalar: crear un clúster gratis en MongoDB Atlas y pegar su cadena de conexión en `MONGODB_URI`.
4. (Opcional) **Postman** o **Insomnia**, o la extensión **REST Client** de VS Code.

## 2. Ejecutar
En VS Code: Archivo -> Abrir carpeta -> esta carpeta. Abre la terminal (Ctrl + `):

    npm install
    npm start

Debe mostrar:  `MongoDB conectado: proyecto_solar`  y  `Servidor listo en http://localhost:3000`
Abre http://localhost:3000 para ver la aplicación web.

La configuración está en el archivo `.env` (puerto, cadena de conexión y clave del token).
Si no existe, copia `.env.example` como `.env`. La base `proyecto_solar` y sus colecciones
(`usuarios`, `productos`) se crean solas; la primera vez se cargan 6 productos de ejemplo.

## 3. Estructura (arquitectura por capas, orientada a objetos)
    src/
      config/        env.js (variables), database.js (clase Database: conexión a MongoDB)
      models/        Usuario.js, Producto.js  (esquemas Mongoose + validaciones)
      services/      UsuarioService, ProductoService, AuthService  (lógica de negocio y acceso a datos)
      controllers/   UsuarioController, ProductoController, AuthController  (reciben la petición y responden)
      routes/        index.js  (define los endpoints)
      middlewares/   auth.js (verifica el token), errorHandler.js (errores -> JSON con código HTTP)
      utils/         AppError.js (error con código HTTP), asyncHandler.js
      app.js         configura Express        server.js  arranca la aplicación
    public/          páginas del frontend (consumen la API)
    pruebas/         colección de Postman/Insomnia y archivo para REST Client

Flujo de una petición:  ruta -> (middleware auth) -> controlador -> servicio -> modelo -> MongoDB

## 4. Endpoints (formato de intercambio: JSON)
| Método | Ruta                | Token | Descripción                          | Respuesta |
|--------|---------------------|-------|--------------------------------------|-----------|
| POST   | /api/usuarios       | No    | Crear usuario (registro)             | 201       |
| POST   | /api/login          | No    | Iniciar sesión, devuelve el token    | 200 / 401 |
| GET    | /api/usuarios       | Sí    | Consultar todos los usuarios         | 200       |
| GET    | /api/usuarios/:id   | Sí    | Consultar un usuario                 | 200 / 404 |
| PUT    | /api/usuarios/:id   | Sí    | Actualizar usuario                   | 200       |
| DELETE | /api/usuarios/:id   | Sí    | Eliminar usuario                     | 200 / 404 |
| POST   | /api/productos      | Sí    | Crear producto o servicio            | 201       |
| GET    | /api/productos      | No    | Consultar todos                      | 200       |
| GET    | /api/productos/:id  | No    | Consultar uno                        | 200 / 404 |
| PUT    | /api/productos/:id  | Sí    | Actualizar                           | 200       |
| DELETE | /api/productos/:id  | Sí    | Eliminar                             | 200 / 404 |

Token: enviar el header  `Authorization: Bearer <token>`  (se obtiene en /api/login; vence en 2 horas).

Ejemplos de cuerpo (JSON):

    POST /api/usuarios   { "nombre": "Wilimar", "email": "wilimar@mail.com", "password": "123456" }
    POST /api/login      { "email": "wilimar@mail.com", "password": "123456" }
    POST /api/productos  { "nombre": "Panel solar 450 W", "descripcion": "...", "tipo": "producto", "precio": 620000, "stock": 25 }

Códigos de error: 400 datos inválidos · 401 sin sesión o credenciales incorrectas · 404 no existe · 409 email repetido.

## 5. Probar la API
- **Postman / Insomnia:** Import -> `pruebas/Postman_API_Solar.postman_collection.json`.
  Ejecuta en orden: "Crear usuario" -> "Iniciar sesión" (guarda el token automáticamente) -> el resto.
  La carpeta "Casos de error" sirve para evidenciar las validaciones.
- **VS Code (REST Client):** abre `pruebas/pruebas.http` y pulsa "Send Request".
- **Navegador:** http://localhost:3000/api/productos (los GET públicos).
- **Aplicación web:** http://localhost:3000  (login, usuarios, productos).
- **Ver los datos en MongoDB Compass:** conéctate a `mongodb://127.0.0.1:27017`, base `proyecto_solar`.

## 6. Roles y permisos
- Los usuarios que se registran desde la página reciben automáticamente el rol `cliente`.
- El cliente puede consultar productos y servicios, pero no puede crear, editar ni eliminar.
- El administrador puede gestionar productos, servicios y usuarios.
- Para asignar el rol de administrador a una cuenta existente, abre MongoDB Compass, selecciona la base `proyecto_solar`, colección `usuarios` y ejecuta en la pestaña de comandos (o mongosh):

      db.usuarios.updateOne(
        { email: "correo-del-administrador@ejemplo.com" },
        { $set: { rol: "administrador" } }
      )

  Cambia el correo de ejemplo por el correo real de la cuenta. Cierra sesión y vuelve a ingresar para que se genere un token con el nuevo rol. Las cuentas restantes pueden quedar como `cliente`.

Los permisos se verifican en el backend: aunque un cliente intente llamar directamente a las rutas POST, PUT o DELETE de productos, la API responde con error 403.

## 7. Buenas prácticas aplicadas
- Separación en capas (rutas, controladores, servicios, modelos) y clases con responsabilidad única.
- Configuración en variables de entorno (`.env`), fuera del código; `.env` está en `.gitignore`.
- Contraseñas cifradas con bcrypt (nunca se guardan ni se devuelven en texto plano).
- Autenticación con JWT y rutas protegidas por middleware.
- Validaciones en el modelo (campos obligatorios, email válido, precio >= 0, stock entero, tipo permitido).
- Manejo centralizado de errores con códigos HTTP correctos y mensajes en JSON.
- async/await, sin código repetido, nombres claros y comentarios.
