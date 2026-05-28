// importamos la conexion a la base de datos
import {supabase} from '../db/db.js';


//obtener todos los pedidos
export const pedidomolde= {
    obtenertodos: async() =>{
        const {data, error}= await supabase
        .from('pedidos')
        .select('*');

        return {data, error};
    }
}

// crear un nuevo pedido
export const crearPedido = async (id, nombre_producto, detalle_producto, precio, fecha,id_use) =>{
    const {data, error} = await supabase
    .from('pedidos')
    .insert([
        {id, nom_producto, det_producto, pre_producto, fe_producto, id_user}
    ])
    .select('*')
    .single();
    return {data, error};
}

//actualizar un pedido
export const actualizarPedido = async (id, nombre_producto, detalle_producto, precio, fecha, id_use) => {
    const {data, error} = await supabase
    .from('pedidos')
    .update({id, nom_producto, det_producto, pre_producto, fe_producto, id_user})
    .eq('id', id)
    .select('*')
    .single();
    return {data, error};
};

//eliminar un pedido
export const eliminarPedido = async (id) => {
    const {data, error} = await supabase
    .from('pedidos')
    .delete()
    .eq('id', id)
    .select('*')
    .single();
    return {data, error};
}