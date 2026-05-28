import "dotenv/config.js"; //Variable de entorno para la conexion a la base de datos.
import { createClient} from "@supabase/supabase-js"; //Importar la libreria de supabase.

//Crear la conexion a la base de datos utilizando las variables de entorno.
const superbaseUrl = process.env.SUPERBASE_URL;
const superbaseKey = process.env.SUPERBASE_KEY;

//Verificación que las variables de entorno se hayan cargado correctamente.
if (!superbaseUrl || !superbaseKey) {
    console.error("❌Error: Las variables de entorno SUPERBASE_URL Y SUPERBASE_KEY no se han cargado correctamente.");
    process.exit(1);
}

//Conexion a la base de datos de supabase.
export const supabase = createClient(superbaseUrl, superbaseKey);

export const conectaDB = () => {
    console.log("✅Conexión a la base de datos establecida correctamente.");
}