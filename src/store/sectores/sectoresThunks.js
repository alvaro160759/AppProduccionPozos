import { getSectores } from "../../services/offline";
import { onErrorListarSector, onFinallyListarSector, onOKListarSector, onStartListarSector } from "./sectoresSlice";

export const startingListarSectores = ()=>{
    return async ( dispatch )=>{
        dispatch( onStartListarSector() );
        try {
            const registros = await getSectores();
            dispatch( onOKListarSector(registros) );
        } catch (error) {
            console.error(error);
            dispatch(onErrorListarSector(typeof error === 'string' ? error : JSON.stringify(error)));
        } finally {
            dispatch( onFinallyListarSector() );
        }
    }
};
