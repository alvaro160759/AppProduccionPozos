import { getLineas } from "../../services/offline";
import { onErrorListarLinea, onFinallyListarLinea, onOKListarLinea, onStartListarLinea } from "./lineasSlice";

export const startingListarLineas = ()=>{
    return async ( dispatch )=>{
        dispatch( onStartListarLinea() );
        try {
            const registros = await getLineas();
            dispatch( onOKListarLinea(registros) );
        } catch (error) {
            console.error(error);
            dispatch(onErrorListarLinea(typeof error === 'string' ? error : JSON.stringify(error)));
        } finally {
            dispatch( onFinallyListarLinea() );
        }
    }
};
