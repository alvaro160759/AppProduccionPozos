import { Button, LinearProgress, ListItem } from "@mui/material";
import { BlockVacio } from "../../components";
import { useNavigate } from "react-router-dom";

export const ListaDias = ({cargandoDias,dias,ruta,background}) => {

        const navigate= useNavigate();
   
        if (cargandoDias) {
            return <LinearProgress />;
        }

        if (!dias.length) {
            return <BlockVacio />
        }

        return dias.length>0 && dias?.map(dia => {
            return <ListItem key={dia.id} disablePadding  >
                <Button
                    sx={dia.seleccionado ? { backgroundColor: {background}, fontWeight: 'bold', color: 'white', borderRadius: 10, height: 50, mb: 1,fontSize:20 } : { width: '100%', borderRadius: 30, height: 50, mb: 1, fontWeight: 'bold',fontSize:20 }}
                    variant="outlined"
                    fullWidth
                    color="inherit"
                    onClick={() => {
                        navigate(`/${ruta}/${dia.fecha_dia}`)
                    }}
                >
                    {`Día ${dia.fecha_dia_formatted}`}
                </Button>
            </ListItem>
        })
    
}