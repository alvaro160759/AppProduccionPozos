import { useDispatch, useSelector } from "react-redux";
import { onLogout, setClave1, setClave2, setModalContraseña, startingLogin } from "../store/auth";
import { sha256 } from "js-sha256";
import { cambiarClave } from "../services/offline";
import { Toast } from "../components/Alert/Toast";

export const useAuthStore = () => {
    const dispatch = useDispatch();
    const { message, status, user,modalContraseña,clave1,clave2 } = useSelector(state=>state.auth);

    const logIn = ({username, password}) => {
        const usernameCase = username.toUpperCase().trim();
        const passwordCoded = sha256(password.trim());
        dispatch( startingLogin({usuario: usernameCase, password: passwordCoded}));
    };

    const logOut = ()=>{
        dispatch( onLogout() );
    };

    const closeModal = (state)=>{
        dispatch(setModalContraseña(false));
        dispatch(setClave1(""))
        dispatch(setClave2(""))
        logOut();
    }

    const cambiarClave1 = (val)=>{
        dispatch(setClave1(val.target.value));
    }

    const cambiarClave2 = (val)=>{
        dispatch(setClave2(val.target.value));
    }

    const guardarNuevaClave = async ({usuario})=>{
        try {
            const {data}= await cambiarClave({usuario, clave1});
            if (data=='1'){
                closeModal();
                Toast({
                    id:"clave_exito",
                    label:"Clave guardada con éxito, sincronizar nuevamente",
                    type:"success"
                })
                                 
            }

        } catch (error) {
            Toast({
                id:"clave_error",
                label:error?.response?.data.message,
                type:"error"
            });
        }   
    };

    return {
        //* Propiedades
        user,
        isLoggedIn  : Boolean(user),
        isLoginLoading : status === "checking",
        errorLogin: message,
        modalContraseña,
        clave1,
        clave2,
        //* Métodos
        logIn, logOut,guardarNuevaClave,cambiarClave1,cambiarClave2,closeModal
    }
}