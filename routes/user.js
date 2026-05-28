import {Router} from "express";

//Importamos los la logica dek controlador.
import {usuarios, crearUsuario, actualizarUsuario, eliminarUsuario} from '../controllers/user.js';
const router= Router();

router.get('/', usuarios);
router.get("/crear", crearUsuario);
router.put("/actualizar/:id", actualizarUsuario);
router.delete("/eliminar/:id", eliminarUsuario);

export default router;