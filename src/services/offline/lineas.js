import { localDataBase as db } from "../../data";

export const getLineas = async (  ) => {

    const empresa=localStorage.getItem('empresa');
    const data = await db.lineas
    .where({id_empresa:empresa})
    .toArray();
    return data;
};
