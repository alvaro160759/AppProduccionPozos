import { createSlice } from "@reduxjs/toolkit";

const defaultInitialState = {
    filtrados: [],
    cargandoListarFiltrados: false,
    errorListarFiltrados: null,
    filtrado: {
        id: null,
        id_sector: '',
        id_linea: '',
        valor_inicial: '',
        hora_inicial: '',
        valor_final: '',
        hora_final: '',
        valor_total: '',
        horas_total: '',
        enviado_inicial: 0,
        enviado_final: 0,
        
    },
    cargandoLeerFiltrado: false,
    errorLeerFiltrado: null,
    cargandoRegistrarFiltrado: false,
    errorRegistrarFiltrado: null,
    cargandoEliminarFiltrado: false,
    errorEliminarFiltrado: null,
    submitOK: 0
};

export const seleccionFiltradoSlice = createSlice({
    name: 'seleccionFiltrado', 
    initialState: defaultInitialState,
    reducers: {
        onStartListarFiltrado : ( state ) => {
            state.cargandoListarFiltrados = true;
            state.errorListarFiltrados = null;
        },
        onOKListarFiltrado : ( state, { payload : filtrados} ) => {
            state.filtrados = filtrados;
        },
        onErrorListarFiltrado : ( state, { payload} ) => {
            state.errorListarFiltrados = payload;
        },
        onFinallyListarFiltrado : ( state ) => {
            state.cargandoListarFiltrados = false;
        },
        onStartLeerFiltrado : (state)=>{
            state.cargandoLeerFiltrado = true;
            state.errorLeerFiltrado = null;
            state.submitOK = 0;
        },
        onOKLeerFiltrado : (state, { payload : filtrado }) => {
            state.filtrado = filtrado;
        },
        onErrorLeerFiltrado: (state, { payload }) => {
            state.errorLeerFiltrado= payload;
        },
        onFinallyLeerFiltrado: (state)=>{
            state.cargandoLeerFiltrado= false;
        },
        onStartRegistrarFiltrado: (state) => {
            state.cargandoRegistrarFiltrado= true;
            state.errorRegistrarFiltrado= null;
        },
        onOKRegistrarFiltrado: (state, { payload : nuevoFiltrado}) => {
            state.filtrado = nuevoFiltrado;
            state.filtrados.push(nuevoFiltrado);
            state.submitOK++;
        },
        onOKActualizarFiltrado: ( state, { payload: editadoFiltrado }) => {
            state.filtrado = {...state.filtrado, ...editadoFiltrado};
            state.filtrados.map( filtrado => {
                if (filtrado.id === editadoFiltrado.id){
                    return {...filtrado, ...editadoFiltrado};
                }

                return filtrado;
            });
            state.submitOK++;
        },
        onErrorRegistrarFiltrado : (state, {payload}) => {
            state.errorRegistrarFiltrado = payload;
        },
        onFinallyRegistrarFiltrado : ( state ) => {
            state.cargandoRegistrarFiltrado  = false;
        },
        onSetRegistrarFiltradoVacio: ( state ) => {
            state.filtrado = defaultInitialState.filtrado;
            state.submitOK = 0;
        },
        modificandoRegistroFiltrado : ( state, { payload }) => {
            const { key, value } = payload;
            state.filtrado[key] = value;
        },
        onStartEliminarRegistroFiltrado : ( state ) => {
            state.cargandoEliminarFiltrado = true;
        },
        onOKEliminarRegistroFiltrado : ( state, { payload : id} ) => {
            state.filtrados = state.filtrados.filter( f => {
                return f.id != id;
            });
        },
        onErrorEliminarRegistroFiltrado : ( state, { payload: error}) => {
            state.errorEliminarFiltrado = error;
        },
        onFinallyEliminarRegistroFiltrado : ( state ) => {
            state.cargandoEliminarFiltrado = false;
        },
        clearErrors : ( state ) =>{
            state.errorEliminarFiltrado = null;
            state.errorLeerFiltrado = null;
            state.errorListarFiltrados = null;
            state.errorRegistrarFiltrado = null;
        },
        reset : (state)=>{
            state = defaultInitialState;
        }
    }
});

export const {
    onStartListarFiltrado,
    onOKListarFiltrado,
    onErrorListarFiltrado,
    onFinallyListarFiltrado,
    onStartLeerFiltrado,
    onOKLeerFiltrado,
    onErrorLeerFiltrado,
    onFinallyLeerFiltrado,
    onStartRegistrarFiltrado,
    onOKRegistrarFiltrado,
    onOKActualizarFiltrado,
    onErrorRegistrarFiltrado,
    onFinallyRegistrarFiltrado,
    onSetRegistrarFiltradoVacio,
    modificandoRegistroFiltrado,
    onStartEliminarRegistroFiltrado,
    onOKEliminarRegistroFiltrado,
    onErrorEliminarRegistroFiltrado,
    onFinallyEliminarRegistroFiltrado,
    clearErrors,
    reset
} = seleccionFiltradoSlice.actions;