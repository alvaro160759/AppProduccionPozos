import { localDataBase as db } from "../../data";

export const getSectores = async (  ) => {

    const empresa=localStorage.getItem('empresa');
    const data = await db.sectores
    .where({id_empresa:empresa})
    .toArray();
    return data;
};
