import { memo, useEffect, useMemo } from "react";
import { Chip, Container, Divider, SpeedDial, SpeedDialAction, SpeedDialIcon, Typography } from "@mui/material";
import { MdAdd, MdUpload as SendIcon } from 'react-icons/md';
import { useNavigate, useParams } from "react-router-dom";
import dateFormat from "dateformat";
import { useEnviar } from "../../hooks";
import { ListSeleccionFiltrado } from "./ListSeleccionFiltrado";
import { TiArrowDownThick, TiArrowUpThick } from "react-icons/ti";
import { useSeleccionFiltrado } from "../../hooks/useSeleccionFiltrado";

const ListSeleccionFiltradoMemo = memo(ListSeleccionFiltrado);

export const SeleccionFiltrado = () => {
    const navigate = useNavigate();
    const { fechaDia } = useParams();
    const actions = [
        { icon: <MdAdd style={{ width: 30, height: 30 }} />, name: 'Agregar',metodo: (e)=>navigate(`/registro-filtrado/${fechaDia}/0`) },
        { icon: <SendIcon style={{ width: 30, height: 30 }}/>, name: 'Enviar',metodo: (e)=>{e.preventDefault();
            onEnviar({fecha_dia: fechaDia,opcion:'F'});}},
      ];
    
    const { cargandoListarFiltrados, filtrados, onListarFiltrados } = useSeleccionFiltrado();
    const cargandoListarFiltradoMemo = useMemo(() => {
        return cargandoListarFiltrados;
    }, [cargandoListarFiltrados]);
    const FiltradoMemo = useMemo(() => {
        return filtrados;
    }, [filtrados]);

    const fechaDiaFormateada = dateFormat(fechaDia, 'dd/mm/yyyy', true);
    const { onEnviar } = useEnviar();

    useEffect(() => {
        onListarFiltrados({ fecha_dia: fechaDia });
    }, []);

    return <Container maxWidth="xs" sx={{ mt: 2 }}>
        <Typography variant="h5" mb={2} align="center">Fecha: <strong>{fechaDiaFormateada}</strong></Typography>
        
        <Divider
            sx={{
                '::before': { borderTop: 'thin solid #ed6c02' },
                '::after': { borderTop: 'thin solid #ed6c02' }
            }}>
            <Chip label="Consumo de agua" color="warning" sx={{ fontSize: 24 }} />
        </Divider>
        <ListSeleccionFiltradoMemo cargandoListarFiltrados={cargandoListarFiltradoMemo} filtrados={FiltradoMemo} fechaDia={fechaDia} />
        

            <SpeedDial
                ariaLabel="SpeedDial basic example"
                sx={{ position: 'absolute', bottom: 19, right: 19 }}
                color="primary"
                icon={<SpeedDialIcon  icon={<TiArrowUpThick style={{ width: 25, height: 25 }}/>} openIcon={<TiArrowDownThick style={{ width: 25, height: 25 }}/>}  />}
            >
                {actions.map((action) => (
                    <SpeedDialAction
                        key={action.name}
                        icon={action.icon}
                        tooltipTitle={action.name}
                        tooltipOpen
                        onClick={action.metodo}
                        FabProps={{
                            sx: {
                                width: 55, height: 55,bgcolor:'#ed6c02',color:'white'
                            }
                          }}
                    />
                ))}
            </SpeedDial >
        
    </Container>
}