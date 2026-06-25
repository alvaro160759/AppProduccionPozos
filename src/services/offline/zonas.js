import { localDataBase as db } from "../../data";

export const getZonas = async (  ) => {

    const empresa=localStorage.getItem('empresa');
    const data = await db.zonas
    .where({id_empresa:empresa})
    .toArray();
    return data;
};
