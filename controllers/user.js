//Importamos los modelos necesarios
import {UserModel, crearUser, actualizarUser, eliminarUser} from '../models/user.js';

//obtener todos los usuarios.
export const usuarios= async(req, res)=>{
    const{data,error}= await UserModel.obtenerTodos();
    if(error){
        return res.status(500).json({error: "Error al obtener los usuarios"});
    }
    return res.status(200).json(data);
};

    //Crear un nuevo usuario.
    export const crearUsuario= async(req, res)=>{
        const{nombre, email, rol, cedula}= req.body;

    //validacion de datos.
    if(!nombre || !email || !rol || !cedula){
        return res.status(400).json({error: "Faltan datos requeridos"});
    }

    //llamamos la funcion del modelo para crear el usuario.
    const{data,error}= await crearUser(nombre, email, rol, cedula);
    if(error){
        return res.status(500).json({error: "Error al crear el usuario"});
    }
        return res.status(201).json({
            mensaje: "Usuario creado exitosamente",
            usuario: data[0]
        });
    };

    //Actualizar datos de usuario.
    export const actualizarUsuario= async(req, res)=>{
        const{id}= req.params;
        const{nombre, email, rol, cedula}= req.body;
    
    //validamos datos.
    if(!nombre || !email || !rol || !cedula){
        return res.status(400).json({error: "Faltan datos requeridos"});
    }

    try{
        const{data,error} = await actualizarUsuario(id, nombre, email, rol, cedula);
        if(error){
            return res.status(400).json({error: "Error al actualizar el usuario", error4:error.mensaje});
        }
        return res.status(200).json({
            mensaje:"Usuario actualizado exitosamente",
            usuario: data [0]
        });
    }catch(error){
        return res.status(500).json({mensaje: "Error del servidor", error: error.mensaje});
    }
};
    //Eliminar usuario.
    export const eliminarUsuario= async(req, res)=>{
        const{id}= req.params;
        try{
            const{data,error} = await eliminarUsuario(id);
            if(error){
                return res.status(400).json({error: "Error al eliminar el usuario", error: error.mensaje});
            }
            //Si el dato no tiene dato vacio.
            if(!data || data.length === 0){
                return res.status(404).json({error: "Usuario no encontrado"});
            }
            return res.status(200).json({
                mensaje: "Usuario eliminado exitosamente",
                usuario: data[0]
            });

        }catch(error){
            return res.status(500).json ({mensaje:"Error del servidor", error: error.mensaje});
        }
};
