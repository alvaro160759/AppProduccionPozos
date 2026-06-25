import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { EMPRESAS } from "../../data/empresas";
import { MenuItem, Container, Typography, Box, Avatar, TextField, Button, Alert, InputAdornment, Icon } from "@mui/material";
import LogoCayalti from '/src/assets/img/logo_cayalti.png';
import { DialogSincronize } from "../../components";
import LoadingButton from '@mui/lab/LoadingButton';
import { useCacheStore, useSincronize } from "../../hooks";
import { useAppUtility } from "../../hooks";
import { PasswordField } from "../../components";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useAuthStore } from "../../hooks";
import { MdArrowForward, MdPerson, MdSync } from "react-icons/md";
import { ModalContraseña } from "./components/DialogContraseña";
import { setClave1 } from "../../store/auth";

const nameApp = import.meta.env.VITE_APP_NAME;

export const Login=()=> {

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/inicio";
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const {empresa, asignarEmpresa} = useCacheStore();
  const {  isLoggedIn, isLoginLoading,modalContraseña, logIn,setStateLoading, closeModal,guardarNuevaClave,clave1,clave2,cambiarClave1,cambiarClave2 } = useAuthStore();
  const { isOpenDialog, isLoadingSincroAsk, registrosTotales, registrosActuales, sincronizeAsk } = useSincronize();
  const { getAppVersion } = useAppUtility();

  useEffect(() => {
    if (isLoggedIn) {
      navigate(from, { replace: true });
    }
  }, [isLoggedIn])

  const iniciarSesion = (e) => {
    e.preventDefault();
    if(username==""){
      setStateLoading({
        isLoading : false,
        error: "Ingrese usuario para continuar"
    });
    return
    }

    logIn({
      username: username.trim(),
      password: password.trim(),
      idempresa:empresa
    });
    window.localStorage.setItem("empresa", empresa);
  };

  const sincronizar = (e) => {
    e.preventDefault();
    sincronizeAsk({id_empresa: empresa});
  };

  const cambiarclave =()=>{
    guardarNuevaClave({usuario:username});
}

  return (
    <Container maxWidth="xs">
      <Button
        sx={{ position: "absolute", top: '12px', right: '12px', fontWeight: "bold" }}
        variant="contained"
        size="small"
        color="success"
        onClick={sincronizar}>
        <MdSync />
        SINCRONIZAR
      </Button>
      <Box
        sx={{
          marginTop: 15,
          padding: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Typography component="h1" variant="h5">
          <strong> {nameApp}</strong>
        </Typography>

        <Avatar sx={{ m: 1, width: 150, height: 150 }} src={ LogoCayalti} />

        <Box component="form" onSubmit={iniciarSesion} noValidate sx={{ mt: 1 }}>
          <TextField
          sx={{
            mt:2,
            textAlign:'center',
            borderRadius:9,
            [`& fieldset`]: {borderRadius: 9}
            }}
            id="select-empresa"
            value={empresa}
            size="small"
            label={"Empresa"}
            color="success"
            select     
            focused     
              
            fullWidth
            onChange={(e) => { asignarEmpresa(e.target.value); }}
          >
            {
              EMPRESAS.map((empresa) => {
                return <MenuItem key={empresa.id} value={empresa.id} sx={{}} >{empresa.name}</MenuItem>
              })
            }
          </TextField>
          <TextField                  
                sx={{mt:2,borderRadius:9,[`& fieldset`]: {borderRadius: 9}}}
                focused
                fullWidth
                onChange={event => setUsername(event.target.value.toUpperCase())}             
                label='Usuario'
                variant="outlined"                 
                color="success" 
                size="small"

                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Icon sx={{ml:1}}>
                        <MdPerson/>
                      </Icon>
                    </InputAdornment>
                  ),
                  endAdornment: (<InputAdornment position="end">
                    <Icon sx={{ml:2}} />
                  </InputAdornment>
                  ),
                  required:true
                }}
                /> 
          <PasswordField fullWidth onChange={(event) => setPassword(event.target.value)}/>
          
          <LoadingButton
                loading={isLoginLoading}
                text="INICIANDO..." 
                fullWidth
                color="warning" 
                type="submit"
                endIcon={<MdArrowForward />}
                variant="contained"
                sx={{ mt: 2,mb:2,borderRadius:9 }}
              >
                INGRESAR
              </LoadingButton>
          

          <Typography textAlign={'center'}>Version {getAppVersion()}</Typography>

          <ModalContraseña 
            open={modalContraseña} 
            titulo={"Crear nueva contraseña"}
            nuevaClave={clave1}
            cambiarNuevaClave={(e)=>cambiarClave1(e)}
            repetirClave={clave2}
            cambiarRepetirClave={cambiarClave2}
            guardar={cambiarclave}
            cerrar={closeModal}
            
          />
          <ToastContainer style={{width:'100%'}}/>
        </Box>
      </Box>
      
      <DialogSincronize isOpen={isOpenDialog} isLoadingServer={isLoadingSincroAsk} progress={(registrosActuales / registrosTotales) * 100} />
    </Container>
  );
}