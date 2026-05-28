//Importamos la conexión a la base de datos.
import{supabase} from '../db/db.js';

//Obterner todos los usuarios
export const factura={
    obtenerTodos: async()=>{
        const{data,error}= await supabase
        .from("facturas")
        .select("*");
        return {data,error};
        }
    };

    //crear un nuevo factura
    export const crearFactura= async(id_factura, descripcion_pedido, fecha, total, id_pedido)=>{
        const{data,error}= await supabase
        .from("facturas")
        .select("*")
        .single();
        return {data,error};
    }

    //Actualizar datos de factura.
    export const actualizarFactura= async(id, id_factura, descripcion_pedido, fecha, total, id_pedido)=>{
        const{data,error} = await supabase
        .single();
        return {data,error};
    }

    //Eliminar una factura.
    export const eliminarFactura= async(id)=>{
        const{data,error} = await supabase
        .from ("facturas")
        .delete()
        .eq("id", id)
        .select("*")
        .single();
        return {data,error};
    }
