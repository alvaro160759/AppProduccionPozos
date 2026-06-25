import { useDispatch, useSelector } from "react-redux";
import { crearDia, startingGetDias } from "../store/listaDias/listaDiasThunks";
import { useState } from "react";
import dateFormat from "dateformat";

export const useInicio = () => {
    const { dias, cargandoDias, errorDias } = useSelector(state => state.listaDias);
    const dispatch = useDispatch();
    const [openModalPozo,setOpenModalPozo]= useState(false);
    const [valueTab, setValue] = useState(0);
    const [fecha, setFecha] = useState(dateFormat(new Date(), 'yyyy-mm-dd'));
    const [fecha_hoy, setFechaHoy] = useState(dateFormat(new Date(), 'yyyy-mm-dd'));

    const cambiarTab = (event, newValue) => {
        setValue(newValue);
    };

    const onListarDias = () => {
        dispatch( startingGetDias() );
    };

    const onCreateDia = ({fecha}) => {
        dispatch( crearDia({fecha,setOpen:setOpenModalPozo}) );
    };

    return {
        dias, 
        cargandoDias, 
        errorDias,
        onCreateDia,
        openModalPozo,
        setOpenModalPozo,
        onListarDias,
        valueTab,
        cambiarTab,
        fecha,
        setFecha,
        fecha_hoy
    };
};