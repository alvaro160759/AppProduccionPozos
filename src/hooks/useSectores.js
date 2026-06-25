import { useDispatch, useSelector } from "react-redux";
import { startingListarSectores } from "../store/sectores/sectoresThunks";

export const useSectores = () => {
    const { sectores, cargandoSectores, errorSectores } = useSelector(state => state.sectores);
    const dispatch = useDispatch();

    const onListar = () => {
        dispatch( startingListarSectores() );
    };

    return {
        sectores, cargandoSectores, errorSectores,
        onListar
    };
};