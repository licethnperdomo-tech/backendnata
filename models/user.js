//importamos la conexion a la base de datos.
import{supabase} from '../db/db.js';

//Obterner todos los usuarios
export const UserModel={
    obtenerTodos: async()=>{
        const{data,error}= await supabase
        .from("usuarios")
        .select("*");
        return {data,error};
        }
    };

    //crear un nuevo usuario
    export const crearUser= async(nombre, email, rol, cedula)=>{
        const{data,error}= await supabase
        .from("usuarios")
        .select("*")
        .single();
        return {data,error};
    }

    //Actualizar datos de usuario.
    export const actualizarUser= async(id, nombre, email, rol, cedula)=>{
        const{data,error} = await supabase
        .single();
        return {data,error};
    }

    //Eliminar un usuario.
    export const eliminarUser= async(id)=>{
        const{data,error} = await supabase
        .from ("usuarios")
        .delete()
        .eq("id", id)
        .select("*")
        .single();
        return {data,error};
    }