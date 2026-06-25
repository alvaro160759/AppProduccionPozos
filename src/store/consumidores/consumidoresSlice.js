import { createSlice } from "@reduxjs/toolkit";

const defaultInitialState = {
    consumidores: [],
    cargandoListarConsumidores: false,
    errorListarConsumidores: null,
};

export const consumidoresSlice = createSlice({
    name: 'consumidores', 
    initialState: defaultInitialState,
    reducers: {
        onStartListarConsumidores : ( state ) => {
            state.cargandoListarConsumidores = true;
            state.errorListarConsumidores = null;
        },
        onOKListarConsumidores : ( state, { payload : consumidores} ) => {
            state.consumidores = consumidores;
        },
        onErrorListarConsumidores : ( state, { payload} ) => {
            state.errorListarConsumidores = payload;
        },
        onFinallyListarConsumidores : ( state ) => {
            state.cargandoListarConsumidores = true;
        },
        reset : (state)=>{
            state = defaultInitialState;
        }
    }
});

export const {
    onStartListarConsumidores,
    onOKListarConsumidores,
    onErrorListarConsumidores,
    onFinallyListarConsumidores,
    reset
} = consumidoresSlice.actions;