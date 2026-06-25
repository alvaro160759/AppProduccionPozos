import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearErrors, startingLeerFiltrado, startingRegistrarRegistroFiltrado, startingActualizarRegistroFiltrado,
            onSetRegistrarFiltradoVacio, modificandoRegistroFiltrado, startingEliminarRegistroFiltrado } from "../store/seleccionFiltrado";

export const useRegistroFiltrado = () => {
    const { submitOK, filtrado, cargandoLeerFiltrado, errorLeerFiltrado, cargandoRegistrarFiltrado, errorRegistrarFiltrado } = useSelector(state => state.seleccionFiltrado);
    const dispatch = useDispatch();

    useEffect(()=>{
        if (Boolean(errorRegistrarFiltrado)){
            let timer = setTimeout(()=>{
                dispatch( clearErrors() );
                timer = null;
            }, 5000);
            return ()=>{
                dispatch( clearErrors() );
                if (timer){
                    clearTimeout(timer);
                }
            };
        }
    }, [errorRegistrarFiltrado]);

    const onLeerFiltrado = ({ id }) => {
        dispatch( startingLeerFiltrado({ id }) );
    };

    const onRegistrarFiltrado = ({ fecha_dia,hora_inicial,hora_final, editando }) => {

        if (filtrado?.id === null){
            //const hora_inicial = dateFormat("HH:MM");
            dispatch( startingRegistrarRegistroFiltrado({...filtrado, fecha_dia, hora_inicial}))
        } else {
            if (!editando){
                //const hora_final = dateFormat("HH:MM");
                dispatch( startingActualizarRegistroFiltrado({...filtrado, fecha_dia, hora_final}));
                return;
            }

            dispatch( startingActualizarRegistroFiltrado({...filtrado, fecha_dia}));
        }
    };

    const onResetRegistrarFiltrado = () => {
        dispatch( onSetRegistrarFiltradoVacio());
    };

    const onModificandoRegistroFiltrado = (key, value) => {
        dispatch( modificandoRegistroFiltrado({key, value}) );
    };

    const onEliminarRegistroFiltrado = () => {
        dispatch( startingEliminarRegistroFiltrado({id: filtrado?.id}) );
    };

    return {
        submitOK, filtrado, cargandoLeerFiltrado, errorLeerFiltrado, cargandoRegistrarFiltrado, errorRegistrarFiltrado,
        onLeerFiltrado, onRegistrarFiltrado, onResetRegistrarFiltrado, onModificandoRegistroFiltrado, onEliminarRegistroFiltrado
    };
};