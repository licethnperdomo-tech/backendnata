import {Router} from "express";

//Importamos los la logica del controlador.
import {factura, crearFactura, actualizarFactura, eliminarFactura} from '../controllers/factura';
const router= Router();

router.get('/', factura);
router.get("/crear", crearFactura);
router.put("/actualizar/:id", actualizarFactura);
router.delete("/eliminar/:id", eliminarFactura);

export default router;