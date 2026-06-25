export const stores = [
    { storeName: "usuarios",  sincronizeAsk: true, definition: "++id,id_empresa,nombres_apellidos,usuario,clave,permiso,estado" },
    { storeName: "zonas", sincronizeAsk: true,  definition: "++id,id_empresa,id_zona,descripcion" },
    { storeName: "pozos", sincronizeAsk: true,  definition: "++id,id_empresa,id_pozo,id_consumidor,descripcion,id_zona,tipocalculo,caudal" },
    { storeName: "sectores", sincronizeAsk: true,  definition: "++id,id_empresa,id_sector,descripcion" },
    { storeName: "lineas", sincronizeAsk: true,  definition: "++id,id_empresa,id_linea,descripcion,id_sector" },
    { storeName: "consumidores", sincronizeAsk: true,  definition: "++id,id_empresa,id_consumidor,descripcion" },
    { storeName: "registroCabecera",  sincronizeAsk: false, 
        definition: "++id,id_empresa,fecha_dia,dni_usuario"
    },
    { storeName: "registroDetalle", sincronizeAsk: false,  
        definition:"++id,id_empresa,id_pozo, descripcion_pozo,consumidor,tipo_calculo,caudal,fecha_dia,dni_usuario,valor_inicial,hora_inicial,valor_final,hora_final,horas_total, valor_total,enviado_inicial,enviado_final",
        indexes : ["[fecha_dia+id_pozo]","[fecha_dia+dni_usuario]","[fecha_dia+dni_usuario+enviado_inicio+enviado_final]","[fecha_dia+enviado_inicial+enviado_final]"]  
    },
    { storeName: "registroDetalleFiltrados", sincronizeAsk: false,  
        definition:"++id,id_empresa,id_linea, descripcion_linea,fecha_dia,dni_usuario,valor_inicial,hora_inicial,valor_final,hora_final,horas_total, valor_total,enviado_inicial,enviado_final",
        indexes : ["[fecha_dia+id_linea]","[fecha_dia+dni_usuario]","[fecha_dia+dni_usuario+enviado_inicio+enviado_final]","[fecha_dia+enviado_inicial+enviado_final]"]  
    },
];