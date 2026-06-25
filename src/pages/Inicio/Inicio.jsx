import { useEffect } from "react";
import { Box, Tab, Tabs } from "@mui/material";
import { useInicio } from "../../hooks/useInicio";
import { GiValve } from "react-icons/gi";
import { FaWater } from "react-icons/fa"; 
import { BodyTab } from "./BodyTab";
import { TabPanel } from "./TabPanel";

export const Inicio = () => {

    const { dias, cargandoDias, onListarDias, onCreateDia, openModalPozo, 
            setOpenModalPozo, valueTab, cambiarTab,fecha,setFecha,fecha_hoy } = useInicio();

    useEffect(() => {
        onListarDias();
    }, []);

    const guardarDia = () => {
        onCreateDia({ fecha })
    }

    return <Box >
        <Tabs
            sx={{ bgcolor: "ThreeDFace" }}
            value={valueTab}
            onChange={cambiarTab} 
        >
            <Tab sx={{ minWidth: "50%", fontWeight: 'bold' }} icon={<GiValve size={30}  />} label="Pozos" />
            <Tab sx={{ minWidth: "50%", fontWeight: 'bold' }} icon={<FaWater size={30}  />} label="Filtrados" />
        </Tabs>

        <TabPanel value={valueTab} index={0} >
            <BodyTab
                titulo={'DÍAS DE PROGRAMACIÓN DE POZOS'}
                dias={dias}
                cargandoDias={cargandoDias}
                fecha={fecha}
                setFecha={setFecha}
                fecha_hoy={fecha_hoy}
                openModalPozo={openModalPozo}
                setOpenModalPozo={setOpenModalPozo}
                guardarDia={guardarDia}
                ruta={'seleccion-pozo'}
                background={'#2e7d32'}
                color={'success'}
            />
        </TabPanel>
        <TabPanel value={valueTab} index={1} >
            <BodyTab
                titulo={'DÍAS DE RIEGO DE FILTRADOS'}
                dias={dias}
                cargandoDias={cargandoDias}
                fecha={fecha}
                setFecha={setFecha}
                fecha_hoy={fecha_hoy}
                openModalPozo={openModalPozo}
                setOpenModalPozo={setOpenModalPozo}
                guardarDia={guardarDia}
                ruta={'seleccion-filtrado'}
                background={'#ed6c02'}
                color={'warning'}
            />
        </TabPanel>
    </Box>
}