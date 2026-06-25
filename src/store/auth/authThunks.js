import { logIn as loginService } from "../../services/offline";
import { onChecking, onLogin, onLogout, onErrorLogin, setModalContraseña } from "./authSlice";
import { Toast } from "../../components/Alert/Toast";

export const startingLogin = ({usuario, password})=>{
    return async ( dispatch, getState)=>{
        dispatch( onChecking() );
        try {
            const response = await loginService({usuario});

            if (!response.length){                
                Toast ({
                    id:"not_existe",
                    label:"Usuario no existe",
                    type:"error"
                })
                throw "usuario no existe";
                //return;
            }

            const usuarioFound  = response[0];
            
            if (usuarioFound.clave == null || usuarioFound.clave == ""){                 
                dispatch(setModalContraseña(true))    
                return            
            }
            
            if (usuarioFound.clave !== password){
                Toast({
                    id:"incorrect",
                    label:"Clave incorrecta",
                    type:"error"
                })
                throw "clave incorrecta";
            }
            
            if (usuarioFound.estado !== '1'){
                
                Toast({
                    id:"inactive",
                    label:"Usuario inactivo",
                    type:"error"
                })
                throw "Usuario inactivo";
            }
            
            if (usuarioFound.permiso !== '1'){

                Toast({
                    id:"not_permiso",
                    label:"Usuario no tiene acceso a este aplicativo",
                    type:"error"
                })
                throw "Usuario no tiene acceso a este aplicativo";
            }

            dispatch( onLogin({
                dni_usuario: usuarioFound.dni_usuario,
                usuario : usuarioFound.usuario,
                nombres_apellidos : usuarioFound.nombre_completo
            }));

        } catch (error) {
            console.error(error);
            dispatch(onErrorLogin(typeof error === 'string' ? error : JSON.stringify(error)));
            setTimeout(()=>{
                dispatch(onLogout());
            }, 1000);
        }
    }
};