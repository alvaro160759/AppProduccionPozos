import { localDataBase as db } from "../../data";

export const getConsumidores = async (  ) => {

    const empresa=localStorage.getItem('empresa');
    const data = await db.consumidores
    .where({id_empresa:empresa})
    .toArray();
    return data;
};
