import { useDispatch, useSelector } from "react-redux";
import { startingListarLineas } from "../store/lineas";

export const useLineas = () => {
    const { lineas, cargandoLineas, errorLineas, } = useSelector(state => state.lineas);
    const dispatch = useDispatch();

    const onListar = () => {
        dispatch( startingListarLineas() );
    };

    return {
        lineas, cargandoLineas, errorLineas,
        onListar
    };
};