const { Router } = require('express');
const asyncHandler = require('../utils/asyncHandler');
const auth = require('../middlewares/auth');
const permitirRol = require('../middlewares/rol');
const soloAdmin = permitirRol('administrador');
const AuthController = require('../controllers/AuthController');
const UsuarioController = require('../controllers/UsuarioController');
const ProductoController = require('../controllers/ProductoController');

const router = Router();
const authCtrl = new AuthController();
const usuarioCtrl = new UsuarioController();
const productoCtrl = new ProductoController();
const h = asyncHandler;

// ----- Autenticación -----
router.post('/login', h(authCtrl.login));

// ----- Usuarios (crear es público = registro; el resto requiere token) -----
router.post('/usuarios', h(usuarioCtrl.crear));
router.get('/usuarios', auth, soloAdmin, h(usuarioCtrl.listar));
router.get('/usuarios/:id', auth, soloAdmin, h(usuarioCtrl.obtener));
router.put('/usuarios/:id', auth, soloAdmin, h(usuarioCtrl.actualizar));
router.delete('/usuarios/:id', auth, soloAdmin, h(usuarioCtrl.eliminar));

// ----- Productos y servicios (consulta pública; cambios solo administrador) -----
router.get('/productos', h(productoCtrl.listar));
router.get('/productos/:id', h(productoCtrl.obtener));
router.post('/productos', auth, soloAdmin, h(productoCtrl.crear));
router.put('/productos/:id', auth, soloAdmin, h(productoCtrl.actualizar));
router.delete('/productos/:id', auth, soloAdmin, h(productoCtrl.eliminar));

module.exports = router;
