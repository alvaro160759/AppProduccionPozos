import { useEffect, useState } from "react";
import { Alert, Button, Container, Grid, MenuItem, Stack, TextField } from "@mui/material"
import { useNavigate, useParams } from "react-router-dom";
import { usePozos } from "../../hooks/usePozos";
import { useZonas } from "../../hooks/useZonas";
import { useRegistroPozo } from "../../hooks/useRegistroPozo";
import { useMessages } from "../../hooks/useMessages";
import { useAppUtility, useConsumidores } from "../../hooks";
import { Autocompletar } from "../../components/Autocomplete";

const styleReadOnly = { backgroundColor: 'gainsboro', color: '#414141', fontSize: '1.15em' };


export const Registro = () => {
    const empresa=localStorage.getItem('empresa');
    const { fechaDia, idRegistroDetalle } = useParams();
    const navigate = useNavigate();
    const { pozos, onListar: onListarPozos } = usePozos();
    const { zonas, onListar: onListarZonas } = useZonas();
    const { consumidores, onListar: onListarConsumidores } = useConsumidores();

    const { addMessage } = useMessages();
    const [zonaSeleccionada, setZonaSeleccionada] = useState("");
    const [tipoCalculo, setTipoCalculo] = useState("");
    const [caudal, setCaudal] = useState("");
    const [open, setOpen] = useState(false);
    const [readOnly, setReadOnly] = useState(true);
    const [editando, setEditando] = useState(false);
    const { submitOK, pozo, cargandoLeerPozo, errorRegistrarPozo,
        onLeerPozo, onRegistrarPozo, onResetRegistrarPozo,
        onModificandoRegistroPozo, onEliminarRegistroPozo } = useRegistroPozo();
    const { confirmar } = useAppUtility();

    const registrandoNuevo = pozo?.id === null;
    const registroCompleto = Boolean(pozo?.valor_total) && Boolean(pozo?.horas_total);
    const registrandoFinal = !registrandoNuevo && !registroCompleto;

    useEffect(() => {
        onListarZonas();
        onListarPozos();
        onListarConsumidores();
    }, []);

    useEffect(() => {
        if (submitOK > 0) {
            setEditando(false);
            addMessage({
                text: 'Registrado correctamente.',
                type: 'success'
            });
        }
    }, [submitOK]);

    useEffect(() => {
        if (idRegistroDetalle == '0') {
            return;
        }

        onLeerPozo({ id: idRegistroDetalle });
    }, [idRegistroDetalle]);

    useEffect(() => {
        return () => {
            onResetRegistrarPozo();
            setEditando(false);
        }
    }, []);

    const handleEliminar = (e) => {
        e.preventDefault();
        confirmar({
            txtMessage: "¿Está seguro que desea eliminar?", onConfirm: () => {
                onEliminarRegistroPozo();
                navigate(-1);
                addMessage({
                    text: 'Eliminado correctamente.',
                    type: 'success'
                });
            }
        })
    };

    return <Container maxWidth="xs" sx={{ mt: 2 }} component={"form"} onSubmit={(e) => {
        e.preventDefault();
        onRegistrarPozo({
            fecha_dia: fechaDia,
            editando,
            tipoCalculo,
            caudal,
            consumidor: pozo?.consumidor,
            hora_inicial: pozo?.hora_inicial,
            hora_final: pozo?.hora_final
        });
    }}>
        {
            cargandoLeerPozo && 'Cargando...'
        }
        {
            Boolean(errorRegistrarPozo) &&
            <Alert variant="filled" severity="error">{errorRegistrarPozo}</Alert>
        }

        
        {

            registrandoNuevo
                ? <>
                    <Grid container spacing={1}>

                        <Grid item xs={12}>
                            <TextField
                                value={empresa=='001'?'CAYALTI':'YARABAMBA'}                                
                                label="Empresa"
                                size="small"
                                fullWidth
                                focused={false}
                                InputProps={{
                                    readOnly: true,
                                    style:  styleReadOnly
                                }}
                            />
                            
                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                value={zonaSeleccionada}
                                onChange={(e) => {
                                    setZonaSeleccionada(e.target.value);
                                }}
                                label="Zona"
                                size="small"
                                select
                                fullWidth
                            >
                                <MenuItem value="" disabled>
                                    <em>Seleccionar Zona</em>
                                </MenuItem>
                                {
                                    zonas?.map(zona => {
                                        return <MenuItem key={zona.id} value={zona.id_zona}>{zona.descripcion}</MenuItem>;
                                    })
                                }
                            </TextField>
                        </Grid>

                        <Grid item xs={12}>
                            <Autocompletar
                                options={pozos?.filter(pozo => {
                                    return pozo.id_zona == zonaSeleccionada;
                                })}
                                label={"Pozo"}
                                cambiar={(e, item) => {
                                    onModificandoRegistroPozo("id_pozo", item.id_pozo);
                                    setTipoCalculo(item.tipocalculo)
                                    setCaudal(item.caudal)
                                    onModificandoRegistroPozo("tipo_calculo", item.tipocalculo);
                                    onModificandoRegistroPozo("caudal", item.caudal);
                                }}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <Autocompletar
                                options={consumidores}
                                label={"Consumidor destino"}
                                cambiar={(event, newValue) => onModificandoRegistroPozo("consumidor", newValue)}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                value={tipoCalculo}
                                onChange={(e) => {
                                    setTipoCalculo(e.target.value);
                                    onModificandoRegistroPozo("tipo_calculo", e.target.value);
                                }}
                                label="Tipo cálculo"
                                size="small"
                                select
                                fullWidth
                            >
                                <MenuItem value="" disabled>
                                    <em>Seleccionar tipo cálculo</em>
                                </MenuItem>
                                <MenuItem value="H" >
                                    <em>Hidrometro</em>
                                </MenuItem>
                                <MenuItem value="C" >
                                    <em>Caudal</em>
                                </MenuItem>
                            </TextField>
                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                value={pozo?.caudal}
                                label="Caudal"
                                size="small"
                                fullWidth
                                focused={false}
                                disabled={pozo?.tipo_calculo == 'H' ? true : false}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                InputProps={{
                                    readOnly: !(editando || registrandoNuevo),
                                    style: !(editando || registrandoNuevo) ? styleReadOnly : {}
                                }}
                                onChange={(e, item) => {
                                    setCaudal(e.target.value)
                                    onModificandoRegistroPozo("caudal", e.target.value);
                                }}
                            >
                            </TextField>
                        </Grid>

                    </Grid>

                </>
                : <Grid container spacing={1}>

                        <Grid item xs={12}>
                            <TextField
                                value={empresa=='001'?'CAYALTI':'YARABAMBA'}                                
                                label="Empresa"
                                size="small"
                                fullWidth
                                focused={false}
                                InputProps={{
                                    readOnly: true,
                                    style:  styleReadOnly
                                }}
                            />
                            
                        </Grid>
                    <Grid item md={12} xs={12} lg={12} >
                        <TextField
                            value={pozo?.descripcion_pozo}
                            label="Pozo"
                            size="small"
                            fullWidth
                            focused={false}
                            InputProps={{
                                readOnly: true,
                                style: styleReadOnly
                            }} />
                    </Grid>

                    <Grid item xs={12}>
                        <Autocompletar
                            value={pozo?.consumidor}
                            options={consumidores}
                            label={"Consumidor destino"}
                            cambiar={(event, newValue) => onModificandoRegistroPozo("consumidor", newValue)}
                            readOnly={readOnly}
                            sx={!(editando || registrandoNuevo) ? styleReadOnly : {}}
                            open={open}
                            onOpen={() => !readOnly && setOpen(true)}
                            onClose={() => setOpen(false)}
                            focused={!(editando || registrandoNuevo) ? false : false}
                        />
                    </Grid>

                    <Grid item xs={12} >
                        <TextField
                            value={pozo?.tipo_calculo == "C" ? "CAUDAL" : "HIDROMETRO"}
                            label="Tipo cálculo"
                            size="small"
                            fullWidth
                            focused={false}
                            InputProps={{
                                readOnly: true,
                                style: styleReadOnly
                            }} />
                    </Grid>
                </Grid>

        }

        <Grid container mb={1} spacing={1}>

            <Grid item xs={6} mt={1}>
                <TextField
                    value={pozo?.valor_inicial}
                    label="Hidrometro Inicial"
                    name="valor_inicial"
                    type="number"
                    size="small"
                    fullWidth
                    focused={false}
                    required={pozo?.tipo_calculo == 'H' ? true : false}
                    disabled={pozo?.tipo_calculo == 'H' ? false : true}
                    InputProps={{
                        readOnly: !(editando || registrandoNuevo),
                        style: !(editando || registrandoNuevo) ? styleReadOnly : {}
                    }}
                    onChange={(e) => {
                        onModificandoRegistroPozo("valor_inicial", e.target.value);
                    }}
                />
            </Grid>
            <Grid item xs={6} mt={1}>
                <TextField
                    value={pozo?.hora_inicial}
                    InputLabelProps={{
                        shrink: true,
                    }}
                    InputProps={{
                        readOnly: !(editando || registrandoNuevo),
                        style: !(editando || registrandoNuevo) ? styleReadOnly : {}
                    }}
                    type="time"
                    label="Hora Inicial"
                    name="hora_final"
                    size="small"
                    fullWidth
                    required
                    focused={false}
                    onChange={(e) => {
                        onModificandoRegistroPozo("hora_inicial", e.target.value);
                    }}
                />
            </Grid>
        </Grid>
        {
            !registrandoNuevo &&
            <Grid container mb={2} spacing={2}>
                <Grid item xs={6}>
                    <TextField
                        value={pozo?.valor_final}
                        type="number"
                        label="Hidrometro Final"
                        name="valor_final"
                        size="small"
                        fullWidth
                        required={pozo?.tipo_calculo == 'H' ? true : false}
                        disabled={pozo?.tipo_calculo == 'H' ? false : true}
                        InputProps={{
                            readOnly: !(editando || registrandoFinal),
                            style: !(editando || registrandoFinal) ? styleReadOnly : {}
                        }}
                        onChange={(e) => {
                            onModificandoRegistroPozo("valor_final", e.target.value);
                        }}
                    />
                </Grid>
                <Grid item xs={6}>
                    <TextField
                        value={pozo?.hora_final}
                        type="time"
                        label="Hora Final"
                        name="hora_final"
                        InputLabelProps={{
                            shrink: true,
                        }}
                        size="small"
                        fullWidth
                        required
                        InputProps={{
                            readOnly: !(editando || registrandoFinal),
                            style: !(editando || registrandoFinal) ? styleReadOnly : {}
                        }}
                        onChange={(e) => {
                            onModificandoRegistroPozo("hora_final", e.target.value);
                        }}
                    />
                </Grid>
            </Grid>
        }
        {
            registroCompleto &&
            <Grid container spacing={1} mb={1}>
                <Grid item xs={6}>
                    <TextField
                        label="Total Cantidad (m3)"
                        size="small"
                        InputProps={{ readOnly: true, style: { backgroundColor: 'gainsboro', color: '#7e7979', fontSize: '1.15em' } }}
                        value={pozo?.valor_total}
                    />
                </Grid>
                <Grid item xs={6}>
                    <TextField
                        label="Total Horas"
                        InputProps={{ readOnly: true, style: { backgroundColor: 'gainsboro', color: '#7e7979', textAlign: 'center', fontSize: '1.15em' } }}
                        value={pozo?.horas_total}
                        size="small"
                    />
                </Grid>
            </Grid>
        }

        {
            (!registroCompleto || editando) &&
            <Button type="submit" fullWidth variant="contained" size="large">GUARDAR</Button>
        }
        {
            (registroCompleto && !editando) &&
            <Stack spacing={1}>
                <Button type="button" fullWidth color="warning" variant="contained" size="large" onClick={(e) => { e.preventDefault(); setEditando(true); setReadOnly(false); }}>EDITAR</Button>
                <Button type="button" fullWidth color="error" variant="contained" size="large" onClick={handleEliminar}>ELIMINAR</Button>
            </Stack>
        }

    </Container>
}