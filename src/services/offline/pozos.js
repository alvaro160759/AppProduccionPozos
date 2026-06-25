import { localDataBase as db } from "../../data";

export const getPozos = async (  ) => {

    const empresa=localStorage.getItem('empresa');
    const data = await db.pozos
        .where({id_empresa:empresa})
        .toArray();
    return data;
};
