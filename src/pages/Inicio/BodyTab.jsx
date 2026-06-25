import { Box, Container, Fab,  List, TextField, Typography } from "@mui/material";
import { MdAdd } from "react-icons/md";
import { ModalSubmitter } from "../../components/ModalSubmitter";
import { ToastContainer } from "react-toastify";
import { ListaDias } from "./ListaDias";

export const BodyTab = ({titulo,openModalPozo,setOpenModalPozo,guardarDia,fecha,setFecha,fecha_hoy,dias,cargandoDias,ruta,background,color}) => {
    return <Box >
        
        <Container maxWidth="lg" >

            <Typography variant="subtitle1" fontWeight={'bold'} align="center">{titulo}</Typography>

            <List
                sx={{
                    width: '100%',
                    maxWidth: '100%',
                    position: 'relative',
                    overflow: 'auto',
                    maxHeight: 580
                }}
            >
                <ListaDias dias={dias} cargandoDias={cargandoDias} ruta={ruta} background={background}/>
            </List>

            <ModalSubmitter
                open={openModalPozo}
                modalTitle={"Nuevo día"}
                onClose={() => setOpenModalPozo(false)}
                guardar={guardarDia}
                children={
                    <TextField
                        sx={{ mt: 2 }}
                        type="date"
                        fullWidth
                        defaultValue={fecha}
                        label={"fecha"}
                        InputLabelProps={{ shrink: true }}
                        onChange={(e) => setFecha(e.target.value)}
                        InputProps={{ inputProps: { max: fecha_hoy } }}
                    />
                }
            >
            </ModalSubmitter>
            <ToastContainer></ToastContainer>
        </Container>
        <Fab
            sx={{ position: 'absolute', bottom: 30, right: 30 }}
            color={color}
            onClick={() => setOpenModalPozo(true)}
        >
            <MdAdd />
        </Fab>
    </Box>
}