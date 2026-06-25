import { useDispatch, useSelector } from "react-redux";
import { startingListarConsumidores } from "../store/consumidores/consumidoresThunks";

export const useConsumidores = () => {
    const { consumidores, cargandoConsumidores, errorConsumidores } = useSelector(state => state.consumidores);
    const dispatch = useDispatch();

    const onListar = () => {
        dispatch( startingListarConsumidores() );
    };

    return {
        consumidores, cargandoConsumidores, errorConsumidores,
        onListar
    };
};