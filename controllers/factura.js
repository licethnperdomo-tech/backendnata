import {factura, crearFactura, actualizarFactura, eliminarFactura} from '../models/factura.js';

//obtener todos los pedidos.
export const factura= async(req, res)=>{
    const{data,error}= await factura.obtenerTodos();
    if(error){
        return res.status(500).json({error: "Error al obtener las facturas"});
    }
    return res.status(200).json(data);
};

    //Crear un nuevo pedido.
    export const crearFactura= async(req, res)=>{
        const{id_factura, descripcion_pedido, fecha, total, id_pedido}= req.body;

    //validacion de datos.
    if(!id_factura || !descripcion_pedido || !fecha || !total || !id_pedido){
        return res.status(400).json({error: "Faltan datos requeridos"});
    }

    //llamamos la funcion del modelo para crear el pedido.
    const{data,error}= await crearFactura(id_factura, descripcion_pedido, fecha, total, id_pedido);
    if(error){
        return res.status(500).json({error: "Error al crear la factura"});
    }
        return res.status(201).json({
            mensaje: "Factura creada exitosamente",
            factura: data[0]
        });
    };

    //Actualizar datos de factura.
    export const actualizarFactura= async(req, res)=>{
        const{id}= req.params;
        const{id_factura, descripcion_pedido, fecha, total, id_pedido}= req.body;

    //validamos datos.
    if(!id_factura || !descripcion_pedido || !fecha || !total || !id_pedido){
        return res.status(400).json({error: "Faltan datos requeridos"});
    }

    try{
        const{data,error} = await actualizarFactura(id, id_factura, descripcion_pedido, fecha, total, id_pedido);
        if(error){
            return res.status(400).json({error: "Error al actualizar la factura", error4:error.mensaje});
        }
        return res.status(200).json({
            mensaje:"La factura actualizada exitosamente",
            factura: data [0]
        });
    }catch(error){
        return res.status(500).json({mensaje: "Error del servidor", error: error.mensaje});
    }
};
    //Eliminar usuario.
    export const eliminarFactura= async(req, res)=>{
        const{id}= req.params;
        try{
            const{data,error} = await eliminarFactura(id);
            if(error){
                return res.status(400).json({error: "Error al eliminar la factura", error: error.mensaje});
            }
            //Si el dato no tiene dato vacio.
            if(!data || data.length === 0){
                return res.status(404).json({error: "Factura no encontrada"});
            }
            return res.status(200).json({
                mensaje: "Factura eliminada exitosamente",
                factura: data[0]
            });

        }catch(error){
            return res.status(500).json ({mensaje:"Error del servidor", error: error.mensaje});
        }
};