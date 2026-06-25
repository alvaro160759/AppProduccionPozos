import { useState } from "react"
import { marcarRegistros, marcarRegistrosFiltrados, obtenerRegistrosEnvio, obtenerRegistrosEnvioFiltrados } from "../services/offline";
import { useAppUtility } from "./useAppUtility";
import dateFormat from "dateformat";
import { useAuthStore } from "./useAuthStore";
import { sincronizeSend } from "../services/online/sincronizeData";
import { useCacheStore } from "./useCacheStore";
import { Toast_error } from "../components/Alert/Toast";

export const useEnviar = () => {
    const [cargandoLocal, setCargandoLocal] = useState(false);
    const [errorLocal, setErrorLocal] = useState(null);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);
    const [isOpenDialog, setIsOpenDialog] = useState(false);
    const { getDevice, alertar } = useAppUtility();
    const { user } = useAuthStore();
    const { empresa } = useCacheStore();

    const onEnviar = async ({ fecha_dia, opcion = 'P' }) => {
        try {
                    
            const idMovil = getDevice();
            const fechaHoraMovil = dateFormat(new Date(), "yyyy-mm-dd HH:MM:ss");
            switch (opcion) {
                    
                case 'P':

                    setCargandoLocal(true);
                    const data = await obtenerRegistrosEnvio({ fecha_dia });

                    const dataProcesada = procesarParaEnvio(data.filter((item) => {
                        if (item.enviado_inicial === 0 && item.enviado_final === 0) {
                            return true;
                        }

                        if (item.enviado_inicial == 1 && item.enviado_final == 0 && Boolean(item?.valor_total)) {
                            return true;
                        }

                        return false;
                    }));

                    if (!dataProcesada.length) {
                        alertar({ txtMessage: "No hay registros para enviar." });
                        return;
                    }

                
                    const cabecera = {
                        opcion:'P',
                        id_empresa: empresa,
                        id_usuario_envio: user.dni_usuario,
                        fecha_hora_movil: fechaHoraMovil,
                        id_movil: idMovil,
                        fecha_dia,
                        detalle: dataProcesada
                    };

                    await sincronizeSend(cabecera);
                    await marcarRegistros({ fecha_dia });

                    alertar({ txtMessage: "Registros enviados correctamente." });
                    break;

                case 'F':

                    setCargandoLocal(true);
                    const dataFiltrados = await obtenerRegistrosEnvioFiltrados({ fecha_dia });

                    const dataProcesadaFiltrados = procesarDataFiltradosParaEnvio(dataFiltrados.filter((item) => {
                        if (item.enviado_inicial === 0 && item.enviado_final === 0) {
                            return true;
                        }

                        if (item.enviado_inicial == 1 && item.enviado_final == 0 && Boolean(item?.valor_total)) {
                            return true;
                        }

                        return false;
                    }));

                    if (!dataProcesadaFiltrados.length) { 
                        alertar({ txtMessage: "No hay registros para enviar." });
                        return;
                    }
                    
                    const cabeceraFiltrados = {
                        opcion:'F',
                        id_empresa: empresa,
                        id_usuario_envio: user.dni_usuario,
                        fecha_hora_movil: fechaHoraMovil,
                        id_movil: idMovil,
                        fecha_dia,
                        detalle: dataProcesadaFiltrados
                    };
              
                    await sincronizeSend(cabeceraFiltrados);
                    await marcarRegistrosFiltrados({ fecha_dia });

                    alertar({ txtMessage: "Registros enviados correctamente." });
                break;

            }


        } catch (error) {
            console.error("Error en onEnviar:", error.response?.data);
            Toast_error({ label: error.response.data.message });
            setErrorLocal(error);
        } finally {
            setCargandoLocal(false);
        }
    };

    const procesarParaEnvio = (data) => {
        return data.map(item => {

            const nuevoItem = {
                id: item.id,
                id_pozo: item.id_pozo,
                valor_inicial: item.valor_inicial,
                hora_inicial: item.hora_inicial,
                caudal: item.caudal,
                tipo_calculo: item.tipo_calculo,
                nombre: item.descripcion_pozo,
                valor_total: item.valor_total,
                horas_total: item.horas_total,
                consumidor: item.consumidor
            };

            if (Boolean(item?.hora_final)) {
                return {
                    ...nuevoItem,
                    valor_final: item.valor_final,
                    hora_final: item.hora_final,
                    caudal: item.caudal,
                    tipo_calculo: item.tipo_calculo,
                    nombre: item.descripcion_pozo,
                    valor_total: item.valor_total,
                    horas_total: item.horas_total,
                    consumidor: item.consumidor
                };
            }

            return nuevoItem;
        });
    };

    const procesarDataFiltradosParaEnvio = (data) => {
        return data.map(item => {

            const nuevoItem = {
                id: item.id,
                id_linea: item.id_linea,
                nombre: item.descripcion_linea,
                valor_inicial: item.valor_inicial,
                hora_inicial: item.hora_inicial,
                
                valor_total: item.valor_total,
                horas_total: item.horas_total
            };

            if (Boolean(item?.hora_final)) {
                return {
                    ...nuevoItem,
                    valor_final: item.valor_final,
                    hora_final: item.hora_final,
                    nombre: item.descripcion_linea,
                    valor_total: item.valor_total,
                    horas_total: item.horas_total
                };
            }

            return nuevoItem;
        });
    };

    return {
        cargandoEnviar: cargando, errorEnviar: error, isOpenDialog,
        onEnviar
    };
}