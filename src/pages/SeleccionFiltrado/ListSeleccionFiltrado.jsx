import { Box, Chip, Divider, LinearProgress, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography } from "@mui/material";
import { BlockVacio } from "../../components";
import { MdCheckCircle as CheckIcon } from 'react-icons/md';
import { useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";

const CheckIconVerde = () => {
    return <CheckIcon style={{ color: "green", fontSize: 14 }} />
};

const ListItemTextPrimary = ({ descripcionPozo, enviadoInicial, enviadoFinal }) => {
    return <Typography>
        {Boolean(enviadoInicial) && <CheckIconVerde />}
        {Boolean(enviadoFinal) && <CheckIconVerde />}
        {descripcionPozo}
    </Typography>
};


export const ListSeleccionFiltrado = ({ cargandoListarFiltrados = false, filtrados = [], fechaDia }) => {
    const navigate = useNavigate();
    const ListaPozos = () => {

        
        if (cargandoListarFiltrados) {
            return <LinearProgress />;
        }

        if (!filtrados.length) {
            return <BlockVacio />
        }

        return filtrados?.map(filtrado => {

            const EstaCompleto = Boolean(filtrado?.valor_total) //&& Boolean(pozo?.valor_inicial);
            const color = EstaCompleto ? 'success' : 'error';
            const rotulo = EstaCompleto ? 'COMPLETO' : 'INCOMPLETO';
            return <Box>
                <ListItem key={filtrado.id} disablePadding>
                    <ListItemButton  onClick={() => {
                        navigate(`/registro-filtrado/${fechaDia}/${filtrado.id}`)
                    }}>
                        <ListItemText key={filtrado.id} primary={<ListItemTextPrimary descripcionPozo={filtrado.descripcion_linea} enviadoInicial={filtrado.enviado_inicial} enviadoFinal={filtrado.enviado_final} />} />
                        <ListItemIcon>
                            <Chip label={rotulo} size="small" color={color} variant="contained" />
                        </ListItemIcon>
                    </ListItemButton>

                </ListItem>
                <Divider />
            </Box>
        });
    };

    return <Box>
        <List sx={{ maxHeight: 'calc(100vh - 300px)', overflow: 'scroll' }}>
            <ListaPozos />
        </List>
        <ToastContainer />
    </Box>
};