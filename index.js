// Importar toda la funcionalidad de express.
import express from 'express';
import dotenv from 'dotenv';
import { conectaDB,supabase} from './db/db.js';

dotenv.config(); // Cargar las variables de entorno desde el archivo .env
conectaDB(); // Establecer la conexión a la base de datos

//Crear la aplicación de express.
const app = express();

//leer el json de las peticiones.
app.use(express.json());

// Crear la primera ruta.
app.get('/', (req, res)=>{
    res.json({
        Mensaje: "Bienvenido a mi clase de express", 
        estado:"En linea",
        version: "1.0.0"
    });
});




//definimos el puerto de escucha.
const PORT = 3000;

//Definimos el cuerpo donde estará nuestro servidor.
app.listen(PORT, ()=>{
    console.log(`Servidor escuchando en el puerto ${PORT}`);
    console.log(`http://localhost:${PORT}`);
});
