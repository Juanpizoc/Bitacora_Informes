/* Contenido de la Bitácora y de Informes. Para actualizarlo: edita en la página,
   toca "Bajar datos.js" y reemplaza este archivo. */
window.DATOS = {
  "paginas": {
    "inicio": {
      "orden": 1,
      "nombre": "Landing Page (Inicio)",
      "estado": "Aprobado",
      "nota": "Banner azul, 5 tarjetas de navegación y botones hover verde",
      "responsable": "",
      "fecha": ""
    },
    "resumen": {
      "orden": 2,
      "nombre": "Resumen Ejecutivo",
      "estado": "Aprobado",
      "nota": "Barra fija superior, 4 filtros, 4 KPIs y gráficos azul/verde",
      "responsable": "",
      "fecha": ""
    },
    "mercados": {
      "orden": 3,
      "nombre": "Mercados",
      "estado": "Aprobado",
      "nota": "Fila unificada filtros+KPIs, Treemap corporativo y matriz con barras",
      "responsable": "",
      "fecha": ""
    },
    "marcas": {
      "orden": 4,
      "nombre": "Marcas",
      "estado": "En diseño",
      "nota": "Colores fijos por marca, KPIs negativos en rojo, ranking divergente",
      "responsable": "",
      "fecha": ""
    },
    "canal": {
      "orden": 5,
      "nombre": "Informes por Canal",
      "estado": "Aprobado",
      "nota": "6 tarjetas con círculos pastel y contorno activo #2B70B4",
      "responsable": "",
      "fecha": ""
    },
    "regiones": {
      "orden": 6,
      "nombre": "Regiones",
      "estado": "Pendiente",
      "nota": "Aplicar barra fija, paleta oficial y mapa/gráficos estandarizados",
      "responsable": "",
      "fecha": ""
    },
    "ytd": {
      "orden": 7,
      "nombre": "Desempeño YTD",
      "estado": "Pendiente",
      "nota": "Aplicar barra fija, paleta oficial y comparativos AA vs Actual",
      "responsable": "",
      "fecha": ""
    }
  },
  "registro": {
    "h1": {
      "fecha": "2026-12-28",
      "tipo": "Hallazgo",
      "pagina": "Todo el informe",
      "titulo": "Los gráficos aún usan los colores por defecto de Power BI",
      "detalle": "Resumen, Mercados, Marcas y Regiones muestran #118DFF, #12239E, #E66C37 o #6B007B en lugar de la paleta oficial. Resumen y Mercados figuran como aprobadas: conviene revisar ese estado.",
      "responsable": "",
      "cerrado": false,
      "creado": 9
    },
    "h2": {
      "fecha": "2026-12-28",
      "tipo": "Hallazgo",
      "pagina": "Todo el informe",
      "titulo": "Los meses salen en orden alfabético",
      "detalle": "En Resumen y Marcas el eje va Abr, Ago, Dic, Ene… y la tendencia se lee mal. Solución: ordenar la columna Mes por un número año-mes (Ordenar por columna).",
      "responsable": "",
      "cerrado": false,
      "creado": 8
    },
    "h3": {
      "fecha": "2026-12-28",
      "tipo": "Hallazgo",
      "pagina": "Todo el informe",
      "titulo": "Las tarjetas de Share suman participaciones",
      "detalle": "Con Variable en Todas, el share pasa de 100 porque suma kilos, valor, segmentos y meses. Dejar Variable en selección única y mostrar el dato en %.",
      "responsable": "",
      "cerrado": false,
      "creado": 7
    },
    "h4": {
      "fecha": "2026-12-28",
      "tipo": "Hallazgo",
      "pagina": "Marcas",
      "titulo": "La variación % no coincide con los dos share",
      "detalle": "El porcentaje de la tarjeta no corresponde a (Share Actual - Share AA) / Share AA. En Resumen sí cuadra. Revisar la medida DAX.",
      "responsable": "",
      "cerrado": false,
      "creado": 6
    },
    "h5": {
      "fecha": "2026-12-28",
      "tipo": "Hallazgo",
      "pagina": "Regiones",
      "titulo": "Colombia aparece como una región más",
      "detalle": "El total nacional está en la matriz, el ranking y el treemap junto a las regiones, así que puede duplicar el total. Excluirlo de los gráficos y dejarlo como KPI.",
      "responsable": "",
      "cerrado": false,
      "creado": 5
    },
    "h6": {
      "fecha": "2026-12-28",
      "tipo": "Hallazgo",
      "pagina": "Todo el informe",
      "titulo": "El menú no marca la página activa y cambia el orden",
      "detalle": "Falta el fondo #F0F9E8 con línea verde. Además, el informe muestra Marcas antes de Mercados y el estándar dice lo contrario.",
      "responsable": "",
      "cerrado": false,
      "creado": 4
    },
    "h7": {
      "fecha": "2026-12-28",
      "tipo": "Hallazgo",
      "pagina": "Landing Page (Inicio)",
      "titulo": "Los botones están en verde oscuro",
      "detalle": "Hoy usan #56861C. El estándar pide #2B70B4 en estado normal y #78BE20 al pasar el cursor. Definir cuál queda.",
      "responsable": "",
      "cerrado": false,
      "creado": 3
    },
    "h8": {
      "fecha": "2026-12-28",
      "tipo": "Hallazgo",
      "pagina": "Todo el informe",
      "titulo": "Corregir textos",
      "detalle": "Desempeño YDT debe ser YTD. Partipacion y Participacion van como Participación.",
      "responsable": "",
      "cerrado": false,
      "creado": 2
    }
  },
  "informes": {}
};
