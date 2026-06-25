import axios from "../../api/axios";
import { localDataBase as db } from "../../data";

export const logIn = async ( { usuario }) => {
    const data = await db.usuarios
                        .where("usuario")
                        .equals(usuario)
                        .toArray();
    return data;
};

export const cambiarClave = async ({usuario, clave1}) => {   
    var item={'IDUSUARIO':usuario,'PASSWORD': clave1} 
    return await axios.post('/usuarios/changeClave', item );
};
