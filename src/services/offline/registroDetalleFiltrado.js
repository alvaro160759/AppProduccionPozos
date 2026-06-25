import Dexie from "dexie";
import { localDataBase as db } from "../../data";

const all = Dexie.Promise.all;

export const getRegistrosFiltrados = async ({fecha_dia}) => {
    const data = await db.registroDetalleFiltrados.where({fecha_dia}).toArray();
    return data;
};

export const obtenerRegistrosPorFiltrado = async ( {fecha_dia, id_filtrado}) => {

    const data = await db.registroDetalleFiltrados
                        .where({fecha_dia, id_filtrado})
                        .toArray();

    return data;
};

export const getRegistroFiltrado = async ( {id} ) => {
    const data = await db.registroDetalleFiltrados
                        .where("id")
                        .equals(parseInt(id))
                        .first();
    return data;
};

export const createRegistroFiltrado = async ( {fecha_dia, dni_usuario, id_linea, descripcion_linea, valor_inicial, hora_inicial, enviado_inicial, enviado_final} ) => {
    const id = await db.registroDetalleFiltrados
                        .add({fecha_dia, dni_usuario, id_linea, descripcion_linea, valor_inicial, hora_inicial, enviado_inicial, enviado_final});
    return id;
};

export const updateRegistroFiltrado = async(id, { valor_inicial, hora_inicial, valor_final, hora_final, horas_total, valor_total}) => {
    const update = await db.registroDetalleFiltrados
                            .update(id, {
                                valor_inicial, hora_inicial, valor_final, hora_final, horas_total, valor_total
                            });

    return update;
};

export const deleteRegistroFiltrado = async(id) => {
    return await db.registroDetalleFiltrados.delete(id);
};

export const obtenerRegistrosEnvioFiltrados = async ( {fecha_dia } ) => {
    const data = await db.registroDetalleFiltrados
                        .where({fecha_dia})
                        .toArray();
    return data;
};


export const marcarRegistrosFiltrados = async({fecha_dia}) =>{
    const preResults = await all([
        db.registroDetalleFiltrados.where({fecha_dia}).toArray(),
    ]);

    let resultsToUpdate = preResults.map((result)=>{
        return result.map((o)=>{
            if (Boolean(o?.hora_final)){
                return {...o, enviado_inicial: 1, enviado_final: 1};
            }
            return {...o, enviado_inicial: 1};
        });
    });
    
    await all([
        db.registroDetalleFiltrados.bulkPut(resultsToUpdate[0]),
    ]);

    return preResults;
};