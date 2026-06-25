import { getConsumidores } from "../../services/offline";
import { onErrorListarConsumidores, onFinallyListarConsumidores, onOKListarConsumidores, onStartListarConsumidores } from "./consumidoresSlice";

export const startingListarConsumidores = () =>{
    return async ( dispatch )=>{
        dispatch( onStartListarConsumidores() );
        try {
            const registros = await getConsumidores();
            dispatch( onOKListarConsumidores(registros));
        } catch (error) {
            console.error(error);
            dispatch(onErrorListarConsumidores(typeof error === 'string' ? error : JSON.stringify(error)));
        } finally {
            dispatch( onFinallyListarConsumidores() );
        }
    }
};