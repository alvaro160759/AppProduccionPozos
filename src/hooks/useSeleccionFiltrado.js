import { useDispatch, useSelector } from "react-redux";
import { startingListarFiltrados } from "../store/seleccionFiltrado";

export const useSeleccionFiltrado = () => {
    const { filtrados, cargandoListarFiltrados, errorListarFiltrados } = useSelector(state => state.seleccionFiltrado);
    const dispatch = useDispatch();

    const onListarFiltrados = ({fecha_dia}) => {
        dispatch( startingListarFiltrados({fecha_dia}) );
    };

    return {
        filtrados, cargandoListarFiltrados, errorListarFiltrados,
        onListarFiltrados
    };

};