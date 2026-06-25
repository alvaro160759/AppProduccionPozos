import { useEffect, useState } from "react";
import { Alert, Button, Container, Grid, MenuItem, Stack, TextField } from "@mui/material"
import { useNavigate, useParams } from "react-router-dom";
import { useSectores } from "../../hooks/useSectores";
import { useRegistroFiltrado } from "../../hooks/useRegistroFiltrado";
import { useMessages } from "../../hooks/useMessages";
import { useAppUtility } from "../../hooks";
import { useLineas } from "../../hooks/useLineas";

const styleReadOnly = { backgroundColor: 'gainsboro', color: '#414141', fontSize: '1.15em' };
const empresa = localStorage.getItem('empresa');

export const RegistroFiltrado = () => {
    const empresa = localStorage.getItem('empresa');
    const { fechaDia, idRegistroDetalle } = useParams();
    const navigate = useNavigate();
    const { sectores, onListar: onListarSectores } = useSectores();
    const { lineas, onListar: onListarLineas } = useLineas();

    const { addMessage } = useMessages();
    const [readOnly, setReadOnly] = useState(true);
    const [editando, setEditando] = useState(false);
    const { submitOK, filtrado, cargandoLeerFiltrado, errorRegistrarFiltrado,
        onLeerFiltrado, onRegistrarFiltrado, onResetRegistrarFiltrado,
        onModificandoRegistroFiltrado, onEliminarRegistroFiltrado } = useRegistroFiltrado();
    const { confirmar } = useAppUtility();

    const registrandoNuevo = filtrado?.id === null;
    const registroCompleto = Boolean(filtrado?.valor_total) && Boolean(filtrado?.horas_total);
    const registrandoFinal = !registrandoNuevo && !registroCompleto;

    useEffect(() => {
        onListarSectores();
        onListarLineas();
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

        onLeerFiltrado({ id: idRegistroDetalle });
    }, [idRegistroDetalle]);

    useEffect(() => {
        return () => {
            onResetRegistrarFiltrado();
            setEditando(false);
        }
    }, []);

    const handleEliminar = (e) => {
        e.preventDefault();
        confirmar({
            txtMessage: "¿Está seguro que desea eliminar?", onConfirm: () => {
                onEliminarRegistroFiltrado();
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
        onRegistrarFiltrado({
            fecha_dia: fechaDia,
            editando,
            hora_inicial: filtrado?.hora_inicial,
            hora_final: filtrado?.hora_final
        });
    }}>
        {
            cargandoLeerFiltrado && 'Cargando...'
        }
        {
            Boolean(errorRegistrarFiltrado) &&
            <Alert variant="filled" severity="error">{errorRegistrarFiltrado}</Alert>
        }
        {
            registrandoNuevo
                ? <>
                    <Grid container spacing={1}>

                        <Grid item xs={12}>
                            <TextField
                                value={empresa == '001' ? 'CAYALTI' : 'YARABAMBA'}
                                label="Empresa"
                                size="small"
                                fullWidth
                                focused={false}
                                InputProps={{
                                    readOnly: true
                                }}
                            />

                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                value={filtrado?.id_sector}
                                onChange={(e) => {
                                    onModificandoRegistroFiltrado("id_sector", e.target.value);
                                }}
                                label="Sector"
                                size="small"
                                select
                                fullWidth
                            >
                                <MenuItem value="" disabled>
                                    <em>Seleccionar sector</em>
                                </MenuItem>
                                {
                                    sectores?.map(sector => {
                                        return <MenuItem key={sector.id} value={sector.id_sector}>{sector.descripcion}</MenuItem>;
                                    })
                                }
                            </TextField>
                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                value={filtrado?.id_linea}
                                onChange={(e, val) => {
                                    onModificandoRegistroFiltrado("id_linea", e.target.value);
                                    onModificandoRegistroFiltrado("descripcion_linea", val.props.children);
                                }}
                                label="Línea"
                                size="small"
                                select
                                fullWidth
                            >
                                <MenuItem value="" disabled>
                                    <em>Seleccionar linea</em>
                                </MenuItem>
                                {
                                    lineas?.filter(l => {
                                        return l.id_sector == filtrado?.id_sector;
                                    }).map(linea => {
                                        return <MenuItem key={linea.id} value={linea.id_linea}>{linea.descripcion}</MenuItem>;
                                    })
                                }
                            </TextField>
                        </Grid>
                    </Grid>

                </>
                : <Grid container spacing={1}>
                    <Grid item xs={12}>
                        <TextField
                            value={empresa == '001' ? 'CAYALTI' : 'YARABAMBA'}
                            label="Empresa"
                            size="small"
                            fullWidth
                            focused={false}
                            InputProps={{
                                readOnly: true
                            }}
                        />

                    </Grid>
                    <Grid item md={12} xs={12} lg={12} >
                        <TextField
                            value={filtrado?.descripcion_linea}
                            label="Linea"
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
                    value={filtrado?.valor_inicial}
                    label="Hidrometro Inicial"
                    name="valor_inicial"
                    type="number"
                    size="small"
                    fullWidth
                    focused={false}
                    required
                    InputProps={{
                        readOnly: !(editando || registrandoNuevo),
                        style: !(editando || registrandoNuevo) ? styleReadOnly : {}
                    }}
                    onChange={(e) => {
                        onModificandoRegistroFiltrado("valor_inicial", e.target.value);
                    }}
                />
            </Grid>
            <Grid item xs={6} mt={1}>
                <TextField
                    value={filtrado?.hora_inicial}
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
                        onModificandoRegistroFiltrado("hora_inicial", e.target.value);
                    }}
                />
            </Grid>
        </Grid>
        {
            !registrandoNuevo &&
            <Grid container mb={2} spacing={2}>
                <Grid item xs={6}>
                    <TextField
                        value={filtrado?.valor_final}
                        type="number"
                        label="Hidrometro Final"
                        name="valor_final"
                        size="small"
                        fullWidth
                        required
                        InputProps={{
                            readOnly: !(editando || registrandoFinal),
                            style: !(editando || registrandoFinal) ? styleReadOnly : {}
                        }}
                        onChange={(e) => {
                            onModificandoRegistroFiltrado("valor_final", e.target.value);
                        }}
                    />
                </Grid>
                <Grid item xs={6}>
                    <TextField
                        value={filtrado?.hora_final}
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
                            onModificandoRegistroFiltrado("hora_final", e.target.value);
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
                        value={filtrado?.valor_total}
                    />
                </Grid>
                <Grid item xs={6}>
                    <TextField
                        label="Total Horas"
                        InputProps={{ readOnly: true, style: { backgroundColor: 'gainsboro', color: '#7e7979', textAlign: 'center', fontSize: '1.15em' } }}
                        value={filtrado?.horas_total}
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