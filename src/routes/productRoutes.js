const { Router } = require('express');
const controller = require('../controllers/productController');
const verificarToken = require('../middlewares/authMiddleware');

const router = Router();

router.get('/', verificarToken, controller.listar);
router.get('/:id', verificarToken, controller.obtenerPorId);
router.post('/', verificarToken, controller.crear);
router.put('/:id', verificarToken, controller.actualizar);
router.delete('/:id', verificarToken, controller.eliminar);

module.exports = router;
