import { createRegistroFiltrado, deleteRegistroFiltrado, getRegistroFiltrado, getRegistrosFiltrados, obtenerRegistrosPorFiltrado, obtenerRegistrosPorPozo, updateRegistroFiltrado } from "../../services/offline";
import { onErrorEliminarRegistroFiltrado, onErrorLeerFiltrado, onErrorListarFiltrado, onErrorRegistrarFiltrado, onFinallyEliminarRegistroFiltrado, 
    onFinallyLeerFiltrado, onFinallyListarFiltrado, onFinallyRegistrarFiltrado, onOKActualizarFiltrado, onOKEliminarRegistroFiltrado, onOKLeerFiltrado,
     onOKListarFiltrado, onOKRegistrarFiltrado, onStartEliminarRegistroFiltrado, onStartLeerFiltrado, onStartListarFiltrado, onStartRegistrarFiltrado } from "./seleccionFiltradoSlice";
import dateFormat from "dateformat";


export const startingListarFiltrados = ({fecha_dia})=>{
    return async ( dispatch )=>{
        dispatch( onStartListarFiltrado() );

        try {
            const registros = await getRegistrosFiltrados({fecha_dia});
            dispatch( onOKListarFiltrado(registros) );
        } catch (error) {
            console.error(error);
            dispatch(onErrorListarFiltrado(typeof error === 'string' ? error : JSON.stringify(error)));
        } finally {
            dispatch( onFinallyListarFiltrado() );
        }
    }
};

export const startingLeerFiltrado = ({id})=>{
    return async ( dispatch )=>{
        dispatch( onStartLeerFiltrado() );

        try {
            const registro = await getRegistroFiltrado({id});
            dispatch( onOKLeerFiltrado(registro) );
        } catch (error) {
            console.error(error);
            dispatch(onErrorLeerFiltrado(typeof error === 'string' ? error : JSON.stringify(error)));
        } finally {
            dispatch( onFinallyLeerFiltrado());
        }
    }
};

export const startingRegistrarRegistroFiltrado = ({ fecha_dia, id_linea, valor_inicial, hora_inicial })=>{

    return async ( dispatch, getState )=>{
        const { user } = getState().auth;
        const { lineas } = getState().lineas;

        dispatch( onStartRegistrarFiltrado() );
        try {
            const lineaSeleccionada = lineas.find(f => f.id_linea === id_linea);
            
            if (!Boolean(lineaSeleccionada)){
                throw `No existe el filtrado seleccionado en la base de datos local.`;
            }

            const lineasRepetidas = await obtenerRegistrosPorFiltrado({ fecha_dia,id_linea});
           
            lineasRepetidas.map((item)=>{
                if(!Boolean(item.hora_final)){
                    throw `El filtrado ${lineaSeleccionada.descripcion} aún esta incompleto y no puede registrar uno nuevo`;
                }
            });

            const nuevoRegistro =   {
                                        fecha_dia, dni_usuario: user.dni_usuario, 
                                        id_linea, descripcion_linea : lineaSeleccionada?.descripcion,
                                        valor_inicial:valor_inicial, hora_inicial,
                                        valor_final: '', hora_final: '',
                                        enviado_inicial: 0, enviado_final: 0
                                    };

            console.log(nuevoRegistro);
            const newId = await createRegistroFiltrado(nuevoRegistro);
            dispatch(onOKRegistrarFiltrado({...nuevoRegistro, id: newId}));

        } catch (error) {
            console.error(error);
            dispatch(onErrorRegistrarFiltrado(typeof error === 'string' ? error : JSON.stringify(error)));
        } finally {
            dispatch( onFinallyRegistrarFiltrado() );
        }
    }
};

const calcularDiferenciaEntreTiempos = ({hora_inicial, hora_final}) => {
    const startTime = new Date(hora_inicial); 
    const endTime = new Date(hora_final);
    const difference = endTime.getTime() - startTime.getTime(); // This will give difference in milliseconds
    const resultInMinutes = Math.round(difference / 60000);
    return resultInMinutes; //Horas
}

const convertirMinutosAHorasHexagesimal = (minutos) => {
    const horas = minutos / 60;
    const horasEnteras = parseInt(horas);
    const decimalesHorasSobrantes = horas - horasEnteras;
    const minutosSobrantes = Math.round(decimalesHorasSobrantes * 60);

    return `${horasEnteras > 10 ? horasEnteras : `0${horasEnteras}` }:${minutosSobrantes > 10 ? minutosSobrantes : `0${minutosSobrantes}`}`;
};

export const startingActualizarRegistroFiltrado = ({ id, fecha_dia, valor_inicial, hora_inicial, valor_final, hora_final })=>{
    return async ( dispatch )=>{
        dispatch( onStartRegistrarFiltrado() );
        
        try {
            var dia_siguiente=new Date(fecha_dia);
            dia_siguiente.setDate(dia_siguiente.getDate()+2);
            dia_siguiente=dateFormat(dia_siguiente,'yyyy-mm-dd')
            var horas_total = convertirMinutosAHorasHexagesimal(calcularDiferenciaEntreTiempos({hora_inicial: `${fecha_dia} ${hora_inicial}`, hora_final: `${fecha_dia} ${hora_final}`}));
            if ( hora_inicial > hora_final ){
                horas_total = convertirMinutosAHorasHexagesimal(calcularDiferenciaEntreTiempos({hora_inicial: `${fecha_dia} ${hora_inicial}`, hora_final: `${dia_siguiente} ${hora_final}`}));
            }

            if ( hora_inicial === hora_final ){
                throw `Hora final no puede ser igual a hora inicial`
            }

            //Se calculan los valores pendientes.            
            const valor_total_hidrometro = parseFloat(parseFloat(valor_final) - parseFloat(valor_inicial)).toFixed(2);        
            const editadoRegistro = { valor_inicial, hora_inicial, valor_final, hora_final, horas_total, valor_total:valor_total_hidrometro };
            await updateRegistroFiltrado(id, editadoRegistro);
            dispatch(onOKActualizarFiltrado(editadoRegistro));
        } catch (error) {
            console.error(error);
            dispatch(onErrorRegistrarFiltrado(typeof error === 'string' ? error : JSON.stringify(error)));
        } finally {
            dispatch( onFinallyRegistrarFiltrado() );
        }
    }
};

export const startingEliminarRegistroFiltrado = ({ id }) => {
    return async ( dispatch )=>{
        dispatch( onStartEliminarRegistroFiltrado() );
        try {
            await deleteRegistroFiltrado(id);
            dispatch(onOKEliminarRegistroFiltrado(id));
        } catch (error) {
            console.error(error);
            dispatch(onErrorEliminarRegistroFiltrado(typeof error === 'string' ? error : JSON.stringify(error)));
        } finally {
            dispatch( onFinallyEliminarRegistroFiltrado() );
        }
    }
}