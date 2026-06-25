import { memo, useEffect, useMemo } from "react";
import { Chip, Container, Divider, SpeedDial, SpeedDialAction, SpeedDialIcon, Typography } from "@mui/material";
import { MdAdd, MdUpload as SendIcon } from 'react-icons/md';
import { useNavigate, useParams } from "react-router-dom";
import dateFormat from "dateformat";
import { useSeleccionPozo } from "../../hooks/useSeleccionPozo";
import { useEnviar } from "../../hooks";
import { ListSeleccionPozo } from "./ListSeleccionPozo";
import { TiArrowDownThick, TiArrowUpThick } from "react-icons/ti";

const ListSeleccionPozoMemo = memo(ListSeleccionPozo);


export const SeleccionPozo = () => {
    const navigate = useNavigate();
    const { fechaDia } = useParams();
    const actions = [
        { icon: <MdAdd style={{ width: 30, height: 30 }} />, name: 'Agregar',metodo: (e)=>navigate(`/registro/${fechaDia}/0`) },
        { icon: <SendIcon style={{ width: 30, height: 30 }}/>, name: 'Enviar',metodo: (e)=>{e.preventDefault();
            onEnviar({fecha_dia: fechaDia});}},
      ];
    
   
    const { cargandoListarPozos, pozos, onListarPozos } = useSeleccionPozo();
    const cargandoListarPozosMemo = useMemo(() => {
        return cargandoListarPozos;
    }, [cargandoListarPozos]);
    const pozosMemo = useMemo(() => {
        return pozos;
    }, [pozos]);

    const fechaDiaFormateada = dateFormat(fechaDia, 'dd/mm/yyyy', true);
    const { onEnviar } = useEnviar();

    useEffect(() => {
        onListarPozos({ fecha_dia: fechaDia });
    }, []);

    return <Container maxWidth="xs" sx={{ mt: 2 }}>
        <Typography variant="h5" mb={2} align="center">Fecha: <strong>{fechaDiaFormateada}</strong></Typography>
        <Divider
            sx={{
                '::before': { borderTop: 'thin solid #2e7d32' },
                '::after': { borderTop: 'thin solid #2e7d32' }
            }}>
            <Chip label="Pozos aperturados" color="success" sx={{ fontSize: 24 }} />
        </Divider>
        <ListSeleccionPozoMemo cargandoListarPozos={cargandoListarPozosMemo} pozos={pozosMemo} fechaDia={fechaDia} />
        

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