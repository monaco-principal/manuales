/* Fuentes oficiales del uso del suelo por municipio (código DANE).
   Investigadas y verificadas por el equipo de Mónaco. Para agregar uno: copia una entrada y cambia el código DANE. */
window.FUENTES = {
 "05001": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Mapas Medellín (geovisor de la Alcaldía)",
   "url": "https://www.medellin.gov.co/mapgis9/mapa.jsp?aplicacion=1&css=css/app_mapas_medellin.css",
   "como": "1) Toca Aceptar en el aviso. 2) Arriba a la derecha toca el ícono de Utilidades y luego «Uso Suelo» (espera unos segundos a que cargue). 3) Escribe la dirección sin # ni guiones (ej.: CL 44 52 165) y toca Buscar: el mapa se acerca al predio. 4) En «Actividades urbanas» escribe 4520 y en la lista toca exactamente «Servicios al vehículo liviano» (no «pesado» ni «Servitecas»). 5) En la tabla, en «Estado», escoge «nuevo». 6) Toca «Iniciar análisis» y espera: sale la ventana «Resumen de actividades» con el resultado."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Curadurías urbanas de Medellín (si prefieres que un curador expida el concepto). Lista oficial con direcciones: medellin.gov.co/es/secretaria-gestion-y-control-territorial/curadurias-urbanas-de-medellin/",
   "direccion": "Curaduría Primera: C.C. Gran Plaza, Calle 45 # 53-50, oficina 917",
   "telefono": "604 322 9133"
  },
  "extra": null,
  "notas": "Si el resumen dice permitido, toma pantallazo y ya puedes pedir el concepto. Si dice que el predio «requiere mayor análisis», usa el botón «Ingresar solicitud» de esa misma ventana. Si la dirección no aparece, busca por matrícula (sale en el recibo del predial). La herramienta solo funciona dentro del mapa (Utilidades → Uso Suelo). La consulta es gratis; las curadurías también expiden el concepto por escrito.",
  "verificado": "2026-12-12",
  "video": "tutoriales/medellin.mp4"
 },
 "05088": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Bello",
   "direccion": "Edificio Gaspar de Rodas, Carrera 50 # 51-00",
   "telefono": "604 322 02 06"
  },
  "extra": null,
  "notas": "No encontramos consulta en línea del uso del suelo. Pide el concepto en Planeación con la dirección y la matrícula del local.",
  "verificado": "2026-12-12"
 },
 "05360": {
  "modo": "tramite",
  "mapa": null,
  "tramite": {
   "nombre": "Concepto de uso del suelo – Alcaldía de Itagüí (sede electrónica)",
   "url": "https://www.itagui.gov.co/sitio/tramite/concepto-de-uso-del-suelo",
   "costo": "Gratis",
   "como": "Entra, dale al enlace de la sede electrónica, crea tu usuario (te pide iniciar sesión) y radica la solicitud con la dirección del local. Responden en unos 15 días hábiles."
  },
  "presencial": {
   "oficina": "Dirección Administrativa de Planeación – CAMI, Edificio del Concejo",
   "direccion": "Carrera 51 # 51-55",
   "telefono": "604 373 76 76"
  },
  "extra": null,
  "notas": "También se puede pedir en persona en el CAMI. No encontramos un mapa público para ver el uso por dirección.",
  "verificado": "2026-12-12"
 },
 "05266": {
  "modo": "mapa",
  "mapa": {
   "nombre": "SIGEME – geovisor de Envigado (MapGIS)",
   "url": "https://sigeme.envigado.gov.co/mapgis9/mapa.jsp?aplicacion=4",
   "como": "Busca la dirección del local y prende las capas de Planeación 'Usos principales de suelo urbano' / 'Usos del suelo' para ver qué uso tiene esa zona."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Departamento Administrativo de Planeación – Alcaldía de Envigado",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "El visor sirve para mirar la zona, pero el concepto oficial se pide en Planeación. No encontramos el trámite en línea en la página de la alcaldía.",
  "verificado": "2026-12-12"
 },
 "05631": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Centro Administrativo Municipal, tercer piso",
   "direccion": "Carrera 46 # 75 Sur 36",
   "telefono": "604 440 67 62 ext. 1413"
  },
  "extra": null,
  "notas": "La ficha oficial (octubre 2025) dice que es presencial y tiene costo: se llena el formato F-TS-25, se paga y se radica en el archivo central (Carrera 46 # 75 Sur 86). Responden en 15 días. Ficha: sabaneta.gov.co/tramites/secretaria-de-planeacion/",
  "verificado": "2026-12-12"
 },
 "05380": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Centro Administrativo Jorge Eliécer Echavarría",
   "direccion": "Calle 80 Sur # 58-78",
   "telefono": "604 605 07 07"
  },
  "extra": null,
  "notas": "La página oficial del trámite dice 'trámite presencial', con costo, y 15 días hábiles. Ficha: laestrella.gov.co/tramites-y-servicios/concepto-de-uso-del-suelo",
  "verificado": "2026-12-12"
 },
 "05129": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Centro Administrativo Municipal, Parque Santander",
   "direccion": "Carrera 49 # 129 Sur 50",
   "telefono": "604 378 85 00"
  },
  "extra": null,
  "notas": "Se radica el formato F-SC-44 (está en la página de la alcaldía) con cédula, factura del predial y, si es empresa, cámara de comercio. Responden en máximo 15 días hábiles. Si falta un papel no lo reciben.",
  "verificado": "2026-12-12"
 },
 "05212": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Departamento Administrativo de Planeación – Alcaldía de Copacabana",
   "direccion": "Carrera 50 # 50-15",
   "telefono": "604 274 00 69"
  },
  "extra": null,
  "notas": "El trámite está en la lista oficial de Planeación, pero no encontramos forma de pedirlo en línea. Tiene tarifa (la última publicada es de 2018; pregunta el valor actual).",
  "verificado": "2026-12-12"
 },
 "05308": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Girardota",
   "direccion": "Carrera 15 # 6-35",
   "telefono": "604 322 42 99"
  },
  "extra": null,
  "notas": "El manual de trámites de la alcaldía dice que se entrega en unos 30 días calendario. No encontramos consulta en línea.",
  "verificado": "2026-12-12"
 },
 "05615": {
  "modo": "mapa",
  "mapa": {
   "nombre": "MGEORIO – geovisor de Rionegro (consulta uso de suelos POT)",
   "url": "https://mgeorio.rionegro.gov.co:444/mapgis9/mapa.jsp?aplicacion=37&css=resources/rionegro.css",
   "como": "En el menú del POT abre 'Consulta Uso Suelos POT', busca por matrícula o cédula catastral (o señala el lote en el mapa) y dale 'Buscar': sale la zona y el uso permitido del predio."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Rionegro",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "El concepto oficial se pide en Planeación con el 'Formato Solicitud de Concepto Uso del Suelo' de la página de la alcaldía. Ojo: en la parte rural hay restricciones ambientales de Cornare.",
  "verificado": "2026-12-12"
 },
 "05440": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Marinilla",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos consulta ni solicitud en línea. Hay que ir a Planeación.",
  "verificado": "2026-12-12"
 },
 "05376": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Geo-Ceja – geovisor del municipio de La Ceja",
   "url": "https://www.laceja-antioquia.gov.co/publicaciones/1211/geovisor-municipio-de-la-ceja-del-tambo/",
   "como": "Dale 'Buscar predio', escribe el número de matrícula del local y mira la tabla de usos del suelo que sale."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de La Ceja",
   "direccion": "Carrera 20 # 19-78, Parque Principal",
   "telefono": "604 553 14 14"
  },
  "extra": null,
  "notas": "El visor sirve para mirar; el concepto oficial se pide en Planeación. El visor de la alcaldía está alojado en planealaceja.github.io/VISOR.",
  "verificado": "2026-12-12"
 },
 "05045": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Apartadó",
   "direccion": "Carrera 100 # 103A-02",
   "telefono": "604 828 04 57"
  },
  "extra": null,
  "notas": "La página oficial marca el trámite como presencial (el botón de solicitud en línea está apagado). Responden en unos 30 días hábiles.",
  "verificado": "2026-12-12"
 },
 "05837": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación (oficina del POT) – Alcaldía de Turbo",
   "direccion": "Kilómetro 1 vía a Medellín",
   "telefono": "604 827 32 73"
  },
  "extra": null,
  "notas": "No encontramos consulta en línea. Planeación expide el certificado de uso del suelo.",
  "verificado": "2026-12-12"
 },
 "05154": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Caucasia",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos consulta ni trámite en línea en la página de la alcaldía.",
  "verificado": "2026-12-12"
 },
 "17001": {
  "modo": "tramite",
  "mapa": null,
  "tramite": {
   "nombre": "Concepto de uso del suelo – Alcaldía de Manizales",
   "url": "https://manizales.gov.co/portafolio-servicios/concepto-de-uso-del-suelo/",
   "costo": "Gratis",
   "como": "Se radica una carta de solicitud por la ventanilla virtual (ventanilla.manizales.gov.co) o por la Cámara de Comercio de Manizales (ccmpc.org.co, con registro). Responden en 15 días hábiles."
  },
  "presencial": {
   "oficina": "Secretaría de Planeación – Centro Administrativo Municipal (CAM)",
   "direccion": "Calle 19 # 21-44",
   "telefono": "606 892 80 00"
  },
  "extra": null,
  "notas": "El mapa del POT de Manizales ahora pide usuario y contraseña (revisado el 12-dic-2026). El concepto es gratis y se pide radicando en la ventanilla virtual (ventanilla.manizales.gov.co) o en el CAM. El trámite es gratis y 'parcialmente en línea'. El visor del SIG carga en un puerto raro (3344); si no abre, entra por sig.manizales.gov.co.",
  "verificado": "2026-12-12"
 },
 "17873": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación y Estructura Física – Alcaldía de Villamaría",
   "direccion": "Carrera 4 con calle 9, esquina",
   "telefono": "606 893 28 10"
  },
  "extra": null,
  "notas": "No encontramos consulta en línea.",
  "verificado": "2026-12-12"
 },
 "17174": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación e Infraestructura – Alcaldía de Chinchiná",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos consulta en línea ni el trámite publicado en la página de la alcaldía.",
  "verificado": "2026-12-12"
 },
 "66001": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Pereira",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "Dudoso: no encontramos el trámite ni un visor en la página de la alcaldía (que además bloquea consultas automáticas). Pereira tiene radicación virtual general en doc.pereira.gov.co, pero no confirmamos que sirva para este concepto. Las curadurías y el CAE de la Cámara de Comercio también revisan el uso del suelo.",
  "verificado": "2026-12-12"
 },
 "66170": {
  "modo": "tramite",
  "mapa": null,
  "tramite": {
   "nombre": "Solicitud de certificado de uso de suelos – Alcaldía de Dosquebradas",
   "url": "https://www.dosquebradas.gov.co/web/index.php/atencion-al-ciudadano/tramites-y-servicios/solicitud-uso-de-suelos",
   "costo": "",
   "como": "Llena el formulario en línea con tus datos y la dirección del local. Si el formulario no carga, la misma página trae un enlace directo."
  },
  "presencial": {
   "oficina": "Secretaría de Planeación – CAM, tercer piso",
   "direccion": "Av. Simón Bolívar # 36-44",
   "telefono": "606 351 53 33 ext. 162"
  },
  "extra": null,
  "notas": "El formulario en línea sí abre. La alcaldía dice que es uno de los trámites más pedidos por canales digitales.",
  "verificado": "2026-12-12"
 },
 "66682": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Santa Rosa de Cabal",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "También se puede revisar en Colombia en Mapas (IGAC); a veces la consulta tarda o dice que no hay información, si pasa intenta tocando otro punto del predio. No encontramos consulta en línea.",
  "verificado": "2026-12-12"
 },
 "63001": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Departamento Administrativo de Planeación – CAM",
   "direccion": "Carrera 16 # 15-28",
   "telefono": ""
  },
  "extra": null,
  "notas": "El trámite aparece en la lista oficial, pero el botón 'Realizar' todavía no lleva a ningún lado; la alcaldía dice que 'próximamente' se podrá pedir por la ventanilla virtual (vuvarmenia.gov.co).",
  "verificado": "2026-12-12"
 },
 "63130": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Subsecretaría de Ordenamiento Territorial y Desarrollo Urbano y Rural – Alcaldía de Calarcá",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "También se puede revisar en Colombia en Mapas (IGAC); a veces la consulta tarda o dice que no hay información, si pasa intenta tocando otro punto del predio. No encontramos consulta en línea.",
  "verificado": "2026-12-12"
 },
 "08001": {
  "modo": "mapa+tramite",
  "mapa": {
   "nombre": "Panorama Urbano (Secretaría de Planeación de Barranquilla)",
   "url": "https://secplaneacion.barranquilla.gov.co/PanoramaUrbano/#/PanoramaUrbano",
   "como": "1) Cierra la guía de bienvenida y escoge buscar por «Dirección». 2) Llena la dirección: tipo de vía (Calle), número (ej. 30) y número de la vía generadora (ej. 21); en la derecha escoge tu placa exacta y toca «Seleccionar dirección». 3) Toca «Consultar predio» y luego «Certificados». 4) En «Consulte certificado por palabra clave» escribe «reparacion de vehiculos» y toca Buscar: sale «Permitida» o un aviso de que NO está permitida. Para descargar el certificado piden nombre, cédula y correo."
  },
  "tramite": {
   "nombre": "Certificado de uso del suelo en línea (Panorama Urbano)",
   "url": "https://barranquilla.gov.co/planeacion/planeacion-territorial/concepto-de-uso-del-suelo",
   "costo": "",
   "como": "Desde Panorama Urbano se descarga el certificado de uso del suelo al instante, sin ir a la alcaldía."
  },
  "presencial": null,
  "extra": null,
  "notas": "Las páginas de la alcaldía cargan. La plataforma Panorama Urbano (secplaneacion.barranquilla.gov.co:7000) no abrió el día de la revisión; si falla, llame a la línea 195 o vaya a la Calle 34 No. 43-31. Ojo: el 12-dic-2026 la plataforma tuvo caídas («el servidor backend no responde»); si te pasa, intenta más tarde.",
  "verificado": "2026-12-12"
 },
 "08758": {
  "modo": "tramite",
  "mapa": null,
  "tramite": {
   "nombre": "Certificado de uso del suelo – Secretaría de Planeación de Soledad",
   "url": "https://planeacionsoledad.com.co/secciones/relacion/crear_usu.php?tipo=3",
   "costo": "Gratis",
   "como": "Llene la solicitud y suba en un solo PDF el certificado de tradición, la cédula por ambas caras y un recibo de servicio público. El certificado llega después de que Planeación lo revise."
  },
  "presencial": null,
  "extra": null,
  "notas": "El portal dice «© Alcaldía Municipal de Soledad» pero no es dominio .gov.co. También hay Curaduría Urbana 1 de Soledad (curaduriasoledad1.com.co).",
  "verificado": "2026-12-12"
 },
 "08433": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos consulta en línea. Lleve el certificado de tradición y libertad o el recibo del predial del local y pregunte en Planeación si permiten lavadero de vehículos (CIIU 4520) en esa dirección.",
  "verificado": "2026-12-12"
 },
 "08573": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos consulta en línea. Lleve el certificado de tradición y libertad o el recibo del predial del local y pregunte en Planeación si permiten lavadero de vehículos (CIIU 4520) en esa dirección. Ojo: el PBOT de Puerto Colombia ha tenido demandas; pida que le digan qué norma aplica.",
  "verificado": "2026-12-12"
 },
 "08638": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación (o de Desarrollo Integral) de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos consulta en línea. Lleve el certificado de tradición y libertad o el recibo del predial del local y pregunte en Planeación si permiten lavadero de vehículos (CIIU 4520) en esa dirección. En algunos casos el certificado lo ha firmado la Secretaría de Desarrollo Integral.",
  "verificado": "2026-12-12"
 },
 "13001": {
  "modo": "tramite",
  "mapa": null,
  "tramite": {
   "nombre": "Certificado de uso del suelo – Trámites en línea Alcaldía de Cartagena",
   "url": "https://sigob.cartagena.gov.co/tramites/ciudadano/",
   "costo": "Gratis (Acuerdo 107 de 2022)",
   "como": "Escoja «Certificado de uso del suelo», pulse «Iniciar trámite» y llene los datos del predio y la actividad. Planeación lo revisa y le genera el certificado."
  },
  "presencial": null,
  "extra": null,
  "notas": "El visor MIDAS (midas.cartagena.gov.co) sirve para ver el uso del suelo en el mapa, pero el día de la revisión no cargaba (error 525). Si la actividad sale restringida, piden un concepto previo.",
  "verificado": "2026-12-12"
 },
 "13836": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos consulta en línea. Lleve el certificado de tradición y libertad o el recibo del predial del local y pregunte en Planeación si permiten lavadero de vehículos (CIIU 4520) en esa dirección.",
  "verificado": "2026-12-12"
 },
 "13430": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos consulta en línea. Lleve el certificado de tradición y libertad o el recibo del predial del local y pregunte en Planeación si permiten lavadero de vehículos (CIIU 4520) en esa dirección.",
  "verificado": "2026-12-12"
 },
 "47001": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Control Urbano",
   "direccion": "Calle 14 No. 2-49, Palacio Municipal",
   "telefono": "42096600 ext. 1382"
  },
  "extra": null,
  "notas": "También se puede revisar en Colombia en Mapas (IGAC); a veces la consulta tarda o dice que no hay información, si pasa intenta tocando otro punto del predio. Es gratis y demora unos 15 días hábiles. Lleve certificado de tradición, carta catastral, matrícula mercantil, foto de la fachada y el formato de solicitud. Se puede radicar en persona o por correo (planeacion@santamarta.gov.co). Colombia en Mapas (IGAC) anunció consulta de uso del suelo para Santa Marta en 2022, pero no lo pudimos confirmar.",
  "verificado": "2026-12-12"
 },
 "47189": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Infraestructura y Desarrollo Económico Sostenible (alcaldía)",
   "direccion": "Carrera 11A No. 8A-23, Palacio Municipal",
   "telefono": "300 849 8406"
  },
  "extra": null,
  "notas": "El trámite se paga. La página de la alcaldía lo muestra como «Concepto del uso del suelo para establecimientos comerciales», pero el botón en línea lleva a error. Horario L-V 8-12 y 2-6.",
  "verificado": "2026-12-12"
 },
 "20001": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Oficina Asesora de Planeación Municipal o Curaduría Urbana 1 de Valledupar",
   "direccion": "Curaduría 1: Calle 16 No. 6-60",
   "telefono": "605 589 9922 (Curaduría 1)"
  },
  "extra": null,
  "notas": "No encontramos visor ni formulario en línea que funcione. En 2022 la alcaldía anunció la consulta por la Ventanilla Única Empresarial (vue.gov.co), pero no la pudimos confirmar.",
  "verificado": "2026-12-12"
 },
 "20011": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos consulta en línea. Lleve el certificado de tradición y libertad o el recibo del predial del local y pregunte en Planeación si permiten lavadero de vehículos (CIIU 4520) en esa dirección.",
  "verificado": "2026-12-12"
 },
 "23001": {
  "modo": "tramite",
  "mapa": null,
  "tramite": {
   "nombre": "Certificado de uso de suelo – CURBA Montería (Secretaría de Planeación)",
   "url": "https://curbamonteria.com/secretaria-de-planeacion/solicitud-uso-de-suelo",
   "costo": "",
   "como": "Llene sus datos, escoja la actividad (lavado de vehículos), ponga el número predial de 25 dígitos y suba el predial. Le da una evaluación previa y luego llega el cobro por PSE al correo."
  },
  "presencial": null,
  "extra": null,
  "notas": "Es el enlace que da la página oficial monteria.gov.co (trámite 93). La evaluación previa es orientativa; el certificado tiene costo pero no publican el valor. Responde en unos 15 días hábiles.",
  "verificado": "2026-12-12"
 },
 "23162": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos consulta en línea. Lleve el certificado de tradición y libertad o el recibo del predial del local y pregunte en Planeación si permiten lavadero de vehículos (CIIU 4520) en esa dirección.",
  "verificado": "2026-12-12"
 },
 "23417": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos consulta en línea. Lleve el certificado de tradición y libertad o el recibo del predial del local y pregunte en Planeación si permiten lavadero de vehículos (CIIU 4520) en esa dirección.",
  "verificado": "2026-12-12"
 },
 "23660": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos consulta en línea. Lleve el certificado de tradición y libertad o el recibo del predial del local y pregunte en Planeación si permiten lavadero de vehículos (CIIU 4520) en esa dirección. Se pide con una carta dirigida a Planeación.",
  "verificado": "2026-12-12"
 },
 "70001": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos consulta en línea. Lleve el certificado de tradición y libertad o el recibo del predial del local y pregunte en Planeación si permiten lavadero de vehículos (CIIU 4520) en esa dirección. La alcaldía tenía un proyecto para pedirlo en línea por la Ventanilla Única Empresarial, pero no encontramos que funcione. Demora 15 a 20 días hábiles.",
  "verificado": "2026-12-12"
 },
 "70215": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos consulta en línea. Lleve el certificado de tradición y libertad o el recibo del predial del local y pregunte en Planeación si permiten lavadero de vehículos (CIIU 4520) en esa dirección.",
  "verificado": "2026-12-12"
 },
 "44001": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos consulta en línea. Lleve el certificado de tradición y libertad o el recibo del predial del local y pregunte en Planeación si permiten lavadero de vehículos (CIIU 4520) en esa dirección. Según Colombia Ágil se radica en la alcaldía y también se podría enviar por el portal web, pero no hay formulario propio.",
  "verificado": "2026-12-12"
 },
 "44430": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos consulta en línea. Lleve el certificado de tradición y libertad o el recibo del predial del local y pregunte en Planeación si permiten lavadero de vehículos (CIIU 4520) en esa dirección.",
  "verificado": "2026-12-12"
 },
 "88001": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Gobernación del Archipiélago – Secretaría de Planeación (se radica en la Oficina de archivo y correspondencia)",
   "direccion": "Av. Francisco Newball, edificio Coral Palace, 2.º piso",
   "telefono": "(608) 513 0801 ext. 179-200"
  },
  "extra": null,
  "notas": "En la isla lo expide la Gobernación, no una alcaldía. Cuesta $15.150 (pago en Banco de Occidente según la ficha oficial). Debe ser dueño o poseedor y estar a paz y salvo de predial. Demora unos 8 días.",
  "verificado": "2026-12-12"
 },
 "11001": {
  "modo": "mapa+tramite",
  "mapa": {
   "nombre": "SINUPOT – Secretaría Distrital de Planeación",
   "url": "https://sinu.sdp.gov.co/visor/",
   "como": "Busque la dirección exacta o el CHIP del predio y mire el área de actividad y los usos permitidos (cuadro de usos del POT, Decreto 555 de 2021). Es gratis e inmediato, pero solo informativo."
  },
  "tramite": {
   "nombre": "Concepto de uso – Curaduría Urbana 1 de Bogotá",
   "url": "https://curaduria1.com.co/cu1-online/solicitud-de-conceptos/conceptos-de-uso/",
   "costo": "$104.083 IVA incluido (pago por PSE)",
   "como": "Llene el formulario con la dirección y el CHIP (como salen en el certificado de tradición de menos de 30 días), escriba hasta 3 usos, adjunte cédula o Cámara de Comercio, pague por PSE y suba el soporte."
  },
  "presencial": {
   "oficina": "Curadurías urbanas de Bogotá (concepto oficial) o Secretaría Distrital de Planeación en SuperCADE (consulta gratis)",
   "direccion": "SuperCADE CAD: Av. Carrera 30 # 25-90. SuperCADE Suba: Calle 148 # 103B-95. Curaduría 1: Autopista Norte # 95-31",
   "telefono": "Curaduría 1: (601) 580 4455 ext. 100, 102 o 144"
  },
  "extra": {
   "nombre": "Consulta de usos del suelo – Ventanilla Única Empresarial (VUE)",
   "url": "https://www.vue.gov.co/tramites-y-consultas/consulta-de-usos-del-suelo",
   "como": "Escoja el departamento y Bogotá. Ahí salen el teléfono, el correo y el horario para que le digan, gratis y solo a título informativo, si la actividad se puede en esa dirección."
  },
  "notas": "El concepto oficial lo expiden las curadurías urbanas (con costo); el SINUPOT es gratis pero no sirve como certificado. La Curaduría 1 publicó un aviso de que los conceptos de uso se tramitan presencialmente: llame antes de pagar en línea. Desde fuera de Colombia el SINUPOT no abrió en la prueba; el enlace es el que publica la VUE y la SDP.",
  "verificado": "2026-12-12"
 },
 "25754": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Visor Geográfico POT (Acuerdo 029 de 2026) – Alcaldía de Soacha",
   "url": "https://experience.arcgis.com/experience/eb67ba907cfb462e85e66c9d23d500c8",
   "como": "Use el buscador o haga clic sobre el lote y prenda las capas del POT (categorías del suelo y tratamiento urbanístico) para ver en qué zona queda."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación y Ordenamiento Territorial de Soacha o una curaduría urbana de Soacha",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "Soacha estrenó POT en 2026 (Acuerdo 029). El visor muestra la zona; para que le digan si el lavadero se permite toca pedir el concepto de uso del suelo en planeación o en curaduría.",
  "verificado": "2026-12-12"
 },
 "25286": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación y Ordenamiento Territorial – Alcaldía de Funza",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos visor ni trámite en línea del uso del suelo. El geovisor de la alcaldía es ambiental y no muestra usos. La página de la alcaldía no abrió en la prueba.",
  "verificado": "2026-12-12"
 },
 "25430": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Visor PBOT 2006 – Alcaldía de Madrid (SIG)",
   "url": "https://madridcundi.maps.arcgis.com/apps/webappviewer/index.html?id=70c604dcdd894f09a2214929852ad229",
   "como": "Busque el predio o la dirección, prenda las capas 'Usos urbanos', 'Corredores comerciales' o 'Usos rurales' y haga clic en el lote."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Madrid",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "El visor es del PBOT de 2006 (Acuerdo 017). El concepto oficial lo da planeación del municipio.",
  "verificado": "2026-12-12"
 },
 "25473": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Geovisor Observatorio Territorial – Secretaría de Planeación de Mosquera",
   "url": "https://experience.arcgis.com/experience/f5e2ecfaf50e4f538ac83f6bfd3488b7",
   "como": "Busque el predio, prenda la capa 'Áreas de actividad – suelo urbano PBOT 2013' y haga clic en el lote."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación Municipal de Mosquera",
   "direccion": "Carrera 2 # 2-48, Palacio Municipal, 2.º piso",
   "telefono": "(601) 827 0830 ext. 2700"
  },
  "extra": {
   "nombre": "Consulta de usos del suelo – Ventanilla Única Empresarial (VUE)",
   "url": "https://www.vue.gov.co/tramites-y-consultas/consulta-de-usos-del-suelo",
   "como": "Escoja el departamento y Mosquera. Ahí salen el teléfono, el correo y el horario para que le digan, gratis y solo a título informativo, si la actividad se puede en esa dirección."
  },
  "notas": "En planeación el concepto es gratis y tarda 15 días hábiles; en curaduría urbana cuesta $98.965 (dato de la VUE). Correo: secretariadeplaneacion@mosquera-cundinamarca.gov.co.",
  "verificado": "2026-12-12"
 },
 "25269": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Urbanismo – Alcaldía de Facatativá",
   "direccion": "",
   "telefono": ""
  },
  "extra": {
   "nombre": "Consulta de usos del suelo – Ventanilla Única Empresarial (VUE)",
   "url": "https://www.vue.gov.co/tramites-y-consultas/consulta-de-usos-del-suelo",
   "como": "Escoja el departamento y Facatativá. Ahí salen el teléfono, el correo y el horario para que le digan, gratis y solo a título informativo, si la actividad se puede en esa dirección."
  },
  "notas": "También se puede revisar en Colombia en Mapas (IGAC); a veces la consulta tarda o dice que no hay información, si pasa intenta tocando otro punto del predio. No encontramos visor ni trámite en línea. La VUE remite a la Secretaría de Urbanismo. La página de la alcaldía no abrió en la prueba.",
  "verificado": "2026-12-12"
 },
 "25175": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Dirección de Ordenamiento Territorial – Alcaldía de Chía",
   "direccion": "Carrera 10 # 8-74, 2.º piso, C.C. El Curubito",
   "telefono": "(601) 884 4444 ext. 2113 o 2116"
  },
  "extra": {
   "nombre": "Consulta de usos del suelo – Ventanilla Única Empresarial (VUE)",
   "url": "https://www.vue.gov.co/tramites-y-consultas/consulta-de-usos-del-suelo",
   "como": "Escoja el departamento y Chía. Ahí salen el teléfono, el correo y el horario para que le digan, gratis y solo a título informativo, si la actividad se puede en esa dirección."
  },
  "notas": "No encontramos visor oficial de usos ni trámite en línea. Por la VUE se puede hacer una consulta informativa por teléfono con la Cámara de Comercio.",
  "verificado": "2026-12-12"
 },
 "25126": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Geovisor PBOT Cajicá – Secretaría de Planeación",
   "url": "https://experience.arcgis.com/experience/5dd91de990d046378b688808b6099ccf",
   "como": "En 'Buscar' escriba el predio o la dirección y mire las capas del PBOT en ese lote."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Cajicá",
   "direccion": "Calle 2 # 4-07",
   "telefono": "PBX 883 7077"
  },
  "extra": {
   "nombre": "Consulta de usos del suelo – Ventanilla Única Empresarial (VUE)",
   "url": "https://www.vue.gov.co/tramites-y-consultas/consulta-de-usos-del-suelo",
   "como": "Escoja el departamento y Cajicá. Ahí salen el teléfono, el correo y el horario para que le digan, gratis y solo a título informativo, si la actividad se puede en esa dirección."
  },
  "notas": "El visor lo enlaza la alcaldía en cajica.gov.co/visor-de-consulta-cajica. El concepto oficial lo da planeación.",
  "verificado": "2026-12-12"
 },
 "25899": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Zipaquirá",
   "direccion": "Casa de Gobierno, Calle 5 # 7-70, piso 1",
   "telefono": "(601) 741 8018 ext. 1006"
  },
  "extra": {
   "nombre": "Ficha del trámite – Concepto de uso del suelo (Zipaquirá)",
   "url": "https://tramitesenlineazipaquira.gov.co/tramites/77/concepto-de-uso-del-suelo/",
   "como": "Ahí están los requisitos y el paso a paso."
  },
  "notas": "También se puede revisar en Colombia en Mapas (IGAC); a veces la consulta tarda o dice que no hay información, si pasa intenta tocando otro punto del predio. Cuesta $17.100 y tarda 15 días hábiles. El portal lo marca 'parcialmente en línea', pero hay que radicar, pagar y recibir la visita al predio en persona.",
  "verificado": "2026-12-12"
 },
 "25290": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Fusagasugá",
   "direccion": "",
   "telefono": ""
  },
  "extra": {
   "nombre": "Consulta de usos del suelo – Ventanilla Única Empresarial (VUE)",
   "url": "https://www.vue.gov.co/tramites-y-consultas/consulta-de-usos-del-suelo",
   "como": "Escoja el departamento y Fusagasugá. Ahí salen el teléfono, el correo y el horario para que le digan, gratis y solo a título informativo, si la actividad se puede en esa dirección."
  },
  "notas": "Según la VUE se puede consultar por correo a usodesuelo@fusagasugacundinamarca.gov.co (responden en unas 24 horas). No hay visor en línea.",
  "verificado": "2026-12-12"
 },
 "25307": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Girardot",
   "direccion": "",
   "telefono": ""
  },
  "extra": {
   "nombre": "Consulta de usos del suelo – Ventanilla Única Empresarial (VUE)",
   "url": "https://www.vue.gov.co/tramites-y-consultas/consulta-de-usos-del-suelo",
   "como": "Escoja el departamento y Girardot. Ahí salen el teléfono, el correo y el horario para que le digan, gratis y solo a título informativo, si la actividad se puede en esa dirección."
  },
  "notas": "No encontramos visor ni trámite en línea. En la VUE se puede pedir que lo llamen para una consulta informativa (lunes a viernes, 8 a 12 y 2 a 6).",
  "verificado": "2026-12-12"
 },
 "25843": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Villa de San Diego de Ubaté",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos visor ni trámite en línea, y la página de la alcaldía no abrió en la prueba.",
  "verificado": "2026-12-12"
 },
 "25214": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Mapa de zonificación de usos del suelo – PBOT Cota (SIG Cota)",
   "url": "https://sig-cota.maps.arcgis.com/apps/webappviewer/index.html?id=12266dde282a437a958b72546e3137ab",
   "como": "Ubique el predio (tiene capa predial) y haga clic para ver la zona de uso urbana o rural."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Cota",
   "direccion": "",
   "telefono": "(601) 316 1800 ext. 2001"
  },
  "extra": {
   "nombre": "Consulta de usos del suelo – Ventanilla Única Empresarial (VUE)",
   "url": "https://www.vue.gov.co/tramites-y-consultas/consulta-de-usos-del-suelo",
   "como": "Escoja el departamento y Cota. Ahí salen el teléfono, el correo y el horario para que le digan, gratis y solo a título informativo, si la actividad se puede en esa dirección."
  },
  "notas": "El mapa es del PBOT del año 2000 (Acuerdo 012). Planeación también responde por correo: planeacion@alcaldiacota.gov.co.",
  "verificado": "2026-12-12"
 },
 "25817": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Tocancipá",
   "direccion": "Calle 11 # 6-12",
   "telefono": "(601) 516 9017 ext. 120"
  },
  "extra": {
   "nombre": "Ficha del trámite – Concepto de uso del suelo (Tocancipá)",
   "url": "https://www.tocancipa-cundinamarca.gov.co/atencion-servicios-ciudadania/tramites-servicios/tramites/concepto-uso-del-suelo",
   "como": "Ahí está el formato y los requisitos."
  },
  "notas": "Cuesta 0,25 UVT y tarda 5 días hábiles; piden el recibo del predial y el formato GOTU-F-002. En Tocancipá también hay curaduría 1 (321 281 2250) y 2 (321 349 8016).",
  "verificado": "2026-12-12"
 },
 "25758": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Urbanismo y Desarrollo Territorial – Alcaldía de Sopó",
   "direccion": "Carrera 3 # 2-45",
   "telefono": "(601) 587 6644"
  },
  "extra": {
   "nombre": "Consulta de usos del suelo – Ventanilla Única Empresarial (VUE)",
   "url": "https://www.vue.gov.co/tramites-y-consultas/consulta-de-usos-del-suelo",
   "como": "Escoja el departamento y Sopó. Ahí salen el teléfono, el correo y el horario para que le digan, gratis y solo a título informativo, si la actividad se puede en esa dirección."
  },
  "notas": "Sopó tuvo un formulario en línea (2021), pero hoy el trámite no aparece en su sede electrónica. Pregunte en urbanismo; según la VUE responden en unas 24 horas hábiles.",
  "verificado": "2026-12-12"
 },
 "25377": {
  "modo": "mapa",
  "mapa": {
   "nombre": "LaCaleraMAP – Geovisor de Planeación",
   "url": "https://experience.arcgis.com/experience/55e270898ce846d2a23a990abecde384",
   "como": "Busque el predio y prenda la capa 'Usos urbanos PBOT 2010' (o 'Usos rurales' si es fuera del casco)."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de La Calera",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "El geovisor es de la alcaldía y muestra el PBOT de 2010. El concepto oficial lo da planeación.",
  "verificado": "2026-12-12"
 },
 "25799": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Tenjo",
   "direccion": "",
   "telefono": ""
  },
  "extra": {
   "nombre": "Consulta de usos del suelo – Ventanilla Única Empresarial (VUE)",
   "url": "https://www.vue.gov.co/tramites-y-consultas/consulta-de-usos-del-suelo",
   "como": "Escoja el departamento y Tenjo. Ahí salen el teléfono, el correo y el horario para que le digan, gratis y solo a título informativo, si la actividad se puede en esa dirección."
  },
  "notas": "No encontramos visor ni trámite en línea. Según la VUE la respuesta tarda unas 24 horas.",
  "verificado": "2026-12-12"
 },
 "25785": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Tabio",
   "direccion": "",
   "telefono": ""
  },
  "extra": {
   "nombre": "Consulta de usos del suelo – Ventanilla Única Empresarial (VUE)",
   "url": "https://www.vue.gov.co/tramites-y-consultas/consulta-de-usos-del-suelo",
   "como": "Escoja el departamento y Tabio. Ahí salen el teléfono, el correo y el horario para que le digan, gratis y solo a título informativo, si la actividad se puede en esa dirección."
  },
  "notas": "No encontramos visor ni trámite en línea. Según la VUE la respuesta tarda unas 24 horas hábiles.",
  "verificado": "2026-12-12"
 },
 "25740": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Usos del suelo – Municipio de Sibaté (geovisor)",
   "url": "https://experience.arcgis.com/experience/aff247c7491e42ecb5db374bf78552d6",
   "como": "Busque el predio y mire la capa 'Uso del suelo urbano' o 'Usos de suelo rural' encima del lote."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Sibaté",
   "direccion": "",
   "telefono": ""
  },
  "extra": {
   "nombre": "Consulta de usos del suelo – Ventanilla Única Empresarial (VUE)",
   "url": "https://www.vue.gov.co/tramites-y-consultas/consulta-de-usos-del-suelo",
   "como": "Escoja el departamento y Sibaté. Ahí salen el teléfono, el correo y el horario para que le digan, gratis y solo a título informativo, si la actividad se puede en esa dirección."
  },
  "notas": "El visor lo publica la cuenta oficial del municipio en el SIG de la Gobernación. El concepto oficial lo da planeación.",
  "verificado": "2026-12-12"
 },
 "25295": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Gachancipá",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos visor ni trámite en línea del uso del suelo.",
  "verificado": "2026-12-12"
 },
 "25875": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Cartografía oficial de Villeta (Acuerdo 033 de 2000)",
   "url": "https://www.arcgis.com/apps/mapviewer/index.html?webmap=ba7bf406b6864750ba6164b2555fd7c0",
   "como": "Acerque el mapa al predio y prenda las capas 'Usos del suelo' y 'Norma urbanística'."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Villeta",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "El mapa es de la cuenta oficial del municipio y muestra el EOT del año 2000. El concepto oficial lo da planeación.",
  "verificado": "2026-12-12"
 },
 "15001": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Tunja (o curaduría urbana de Tunja)",
   "direccion": "",
   "telefono": ""
  },
  "extra": {
   "nombre": "Consulta de usos del suelo – Ventanilla Única Empresarial (VUE)",
   "url": "https://www.vue.gov.co/tramites-y-consultas/consulta-de-usos-del-suelo",
   "como": "Escoja el departamento y Tunja. Ahí salen el teléfono, el correo y el horario para que le digan, gratis y solo a título informativo, si la actividad se puede en esa dirección."
  },
  "notas": "No encontramos visor oficial ni trámite en línea. La VUE dice que Tunja aún está habilitando la consulta.",
  "verificado": "2026-12-12"
 },
 "15238": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Departamento Administrativo de Planeación – Alcaldía de Duitama",
   "direccion": "",
   "telefono": ""
  },
  "extra": {
   "nombre": "Consulta de usos del suelo – Ventanilla Única Empresarial (VUE)",
   "url": "https://www.vue.gov.co/tramites-y-consultas/consulta-de-usos-del-suelo",
   "como": "Escoja el departamento y Duitama. Ahí salen el teléfono, el correo y el horario para que le digan, gratis y solo a título informativo, si la actividad se puede en esa dirección."
  },
  "notas": "Consulta informativa gratis por teléfono con la Cámara de Comercio de Duitama: (608) 760 2596 ext. 115, 116, 117 o 128 (lunes a viernes, 8 a 1 y 2 a 5). No hay visor en línea.",
  "verificado": "2026-12-12"
 },
 "15759": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Uso de Suelo en línea – Alcaldía de Sogamoso",
   "url": "http://186.116.11.66/usodesuelo/uso_online/",
   "como": "Escriba el código catastral del predio (sale en el recibo del predial) o use 'Buscar en mapa', y luego escoja la actividad para ver si se permite."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Alcaldía de Sogamoso – Planeación",
   "direccion": "Edificio Torre 6, Calle 15 # 12-14, piso 4",
   "telefono": ""
  },
  "extra": {
   "nombre": "Consulta de usos del suelo – Ventanilla Única Empresarial (VUE)",
   "url": "https://www.vue.gov.co/tramites-y-consultas/consulta-de-usos-del-suelo",
   "como": "Escoja el departamento y Sogamoso. Ahí salen el teléfono, el correo y el horario para que le digan, gratis y solo a título informativo, si la actividad se puede en esa dirección."
  },
  "notas": "Es la herramienta que enlaza la VUE; la dirección es un número (sin https), es normal. Es gratis e inmediata.",
  "verificado": "2026-12-12"
 },
 "15176": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Chiquinquirá",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos visor ni trámite en línea. La página de la alcaldía no abrió en la prueba.",
  "verificado": "2026-12-12"
 },
 "15516": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Paipa",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos visor ni trámite en línea del uso del suelo.",
  "verificado": "2026-12-12"
 },
 "68001": {
  "modo": "mapa+tramite",
  "mapa": {
   "nombre": "POT Bucaramanga 2014-2027 (visor de la Alcaldía)",
   "url": "https://mbucaramanga.maps.arcgis.com/apps/webappviewer/index.html?id=5c32765bb4d544d1a20182ca13fc16b1",
   "como": "Busque la dirección o el predio en el mapa, prenda la capa 'Áreas de Actividad' y toque el predio para ver en qué zona queda."
  },
  "tramite": {
   "nombre": "Concepto de uso del suelo – Consulta para el desarrollo de actividad económica (Alcaldía de Bucaramanga)",
   "url": "https://consultadesarrolloactividadeconomica.bucaramanga.gov.co/",
   "costo": "",
   "como": "Toque 'Realizar solicitud', busque el predio por dirección o número predial, escoja la actividad (lavadero), ponga los metros cuadrados y sus datos. La Alcaldía le responde y usted sigue el caso en 'Consulto mi solicitud' con el radicado."
  },
  "presencial": {
   "oficina": "Secretaría de Planeación / CAME de la Alcaldía",
   "direccion": "Calle 35 # 10-43 (Planeación); CAME: Carrera 11 # 34-52",
   "telefono": "(607) 633 7000"
  },
  "extra": null,
  "notas": "Es la misma página que la Alcaldía enlaza como 'Concepto de uso del suelo'. El mapa sirve para mirar antes de arrendar; el documento oficial es el de la consulta.",
  "verificado": "2026-12-12"
 },
 "68276": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Geoportal de Floridablanca – visor del POT",
   "url": "https://experience.arcgis.com/experience/660ccbf36a364f979d0afb4736078a1a",
   "como": "Busque el predio en el mapa y mire la capa 'Usos del Suelo Urbano' (o 'Usos del Suelo Rural' si es fuera del casco urbano)."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Curadurías Urbanas 1 y 2 de Floridablanca (expiden el concepto); consulta también en la Secretaría de Planeación",
   "direccion": "Alcaldía: Calle 5 # 8-25, piso 3 (Planeación), Casco Antiguo",
   "telefono": "(607) 691 1050 ext. 1504-1505"
  },
  "extra": null,
  "notas": "La Alcaldía no tiene el trámite en línea; el concepto oficial lo dan las curadurías. Ojo: el POT de Floridablanca está en pleito (no está claro si rige el de 2001 o el de 2018), así que el mapa es solo de guía. Confirme con la curaduría antes de arrendar.",
  "verificado": "2026-12-12"
 },
 "68307": {
  "modo": "tramite",
  "mapa": null,
  "tramite": {
   "nombre": "Concepto de uso del suelo para establecimientos – Alcaldía de Girón",
   "url": "https://www.giron-santander.gov.co/ciudadanos/Paginas/Concepto-Uso-Suelo.aspx",
   "costo": "Estampillas municipales $6.100 + departamentales (0,1091 salarios mínimos diarios), según la ficha oficial SUIT",
   "como": "Descargue el formato de solicitud de la misma página, llénelo y fírmelo, escanéelo con la cédula (y el certificado de Cámara de Comercio si es empresa) en un ZIP de máximo 10 MB, súbalo y envíe. Le dan un número para seguir el trámite."
  },
  "presencial": {
   "oficina": "Secretaría de Ordenamiento Territorial – Alcaldía de Girón",
   "direccion": "Calle 28 # 24A-06; sede principal Carrera 25 # 30-32, Parque Principal",
   "telefono": "(607) 646 3030"
  },
  "extra": null,
  "notas": "Piden estar a paz y salvo con el impuesto predial. Respuesta en unos 15 días hábiles.",
  "verificado": "2026-12-12"
 },
 "68547": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Oficina Asesora de Planeación – Alcaldía de Piedecuesta",
   "direccion": "Carrera 15 # 3A-10, local B03",
   "telefono": "(607) 665 0444 ext. 1500-1503"
  },
  "extra": null,
  "notas": "No encontramos consulta ni trámite en línea (la página de la Alcaldía no cargó). Costo según la ficha SUIT: $45.200 por derechos de planeación (puede haber cambiado). Tarda unos 8 días hábiles.",
  "verificado": "2026-12-12"
 },
 "68081": {
  "modo": "mapa+tramite",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": {
   "nombre": "Concepto de uso del suelo – ventanilla PQRSD de la Alcaldía (radicación en línea)",
   "url": "https://sgd.barrancabermeja.gov.co/BARRANCA.Pqrs.Web/Home/Radicado",
   "costo": "",
   "como": "Radique una petición escribiendo que pide 'concepto de uso del suelo' para lavadero de motos, con la dirección y el número predial del local. Guarde el radicado para seguir la respuesta."
  },
  "presencial": {
   "oficina": "Secretaría de Planeación Distrital (o Curaduría Urbana de Barrancabermeja)",
   "direccion": "Planeación: Carrera 8 # 6-19, oficina 301. Curaduría: Carrera 24 # 48-62",
   "telefono": "(607) 611 5555 ext. 2104-2107; curaduría (607) 612 2277"
  },
  "extra": null,
  "notas": "También se puede revisar en Colombia en Mapas (IGAC); a veces la consulta tarda o dice que no hay información, si pasa intenta tocando otro punto del predio. Es la ventanilla general de PQRS, no un formulario solo para uso del suelo; así la registra la ficha oficial SUIT. Respuesta hasta 30 días. La curaduría también expide el concepto, solo en persona.",
  "verificado": "2026-12-12"
 },
 "68679": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de San Gil",
   "direccion": "Calle 12 # 9-51",
   "telefono": "(607) 724 2179"
  },
  "extra": null,
  "notas": "No hay trámite en línea (el sitio de la Alcaldía no cargó). Costo según la ficha SUIT: 2 salarios mínimos diarios (unos $116.700 en 2026). Tarda unos 8 días hábiles.",
  "verificado": "2026-12-12"
 },
 "54001": {
  "modo": "mapa+tramite",
  "mapa": {
   "nombre": "Visor Plan de Ordenamiento (geovisor de la Alcaldía de Cúcuta)",
   "url": "https://portalarcgis.cucuta.gov.co/arcgis/apps/experiencebuilder/experience/?id=1c4223e48ac74a36871ff8c82c23830e",
   "como": "Busque el predio o la dirección en el mapa y toque el lote para ver la norma del POT de esa zona."
  },
  "tramite": {
   "nombre": "Consulta de uso de suelos – Alcaldía de Cúcuta",
   "url": "https://cucuta.gov.co/consulta-uso-de-suelos/",
   "costo": "Gratis (la página dice 'cero costos')",
   "como": "Escribe el número predial nacional de 30 dígitos (sale en el recibo del predial; también lo ves tocando el predio en el geovisor de la Alcaldía) y toca «Consultar». Salen los datos del predio y el botón «Descargar consulta», que baja el PDF con los usos permitidos. Es gratis."
  },
  "presencial": {
   "oficina": "Departamento Administrativo de Planeación / Curadurías Urbanas de Cúcuta",
   "direccion": "Palacio Municipal, Calle 11 # 5-49",
   "telefono": "(607) 596 0051"
  },
  "extra": null,
  "notas": "Según la Alcaldía, el concepto formal de uso del suelo hoy lo expiden las curadurías urbanas; la consulta en línea es gratis y sirve para revisar antes de arrendar.",
  "verificado": "2026-12-12"
 },
 "54874": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación / Subsecretaría de Control Urbano – Alcaldía de Villa del Rosario",
   "direccion": "Palacio Municipal, Avenida 7 # 4-71",
   "telefono": "(607) 570 0387 ext. 112"
  },
  "extra": null,
  "notas": "No encontramos consulta ni trámite en línea; la Alcaldía no tiene el concepto de uso del suelo registrado en el SUIT. Pregunte en Planeación si lo expiden ellos o una curaduría.",
  "verificado": "2026-12-12"
 },
 "54405": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Vivienda y Desarrollo Urbano – Alcaldía de Los Patios",
   "direccion": "Calle 35 # 3-80",
   "telefono": "(607) 582 9959 ext. 209"
  },
  "extra": null,
  "notas": "Solo en persona, según la ficha oficial SUIT. Tarda unos 15 días hábiles.",
  "verificado": "2026-12-12"
 },
 "54498": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Ocaña",
   "direccion": "Carrera 12 # 10-42",
   "telefono": "(607) 563 6300 ext. 135"
  },
  "extra": null,
  "notas": "También se puede revisar en Colombia en Mapas (IGAC); a veces la consulta tarda o dice que no hay información, si pasa intenta tocando otro punto del predio. No hay formulario en línea; la ficha SUIT dice que también se puede pedir por correo. Costo: 2 salarios mínimos diarios (unos $116.700 en 2026). Tarda unos 15 días hábiles.",
  "verificado": "2026-12-12"
 },
 "54518": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Pamplona",
   "direccion": "Palacio Municipal, Carrera 6 con Calle 5",
   "telefono": "(607) 568 2880"
  },
  "extra": null,
  "notas": "Solo en persona. El valor se liquida en la Alcaldía (Acuerdo 27 de 2005). Tarda unos 7 días hábiles.",
  "verificado": "2026-12-12"
 },
 "50001": {
  "modo": "mapa+tramite",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": {
   "nombre": "Concepto de uso del suelo – solicitud en línea de la Alcaldía de Villavicencio",
   "url": "https://historico.villavicencio.gov.co/Ciudadanos/Paginas/Solicitud-Tramite.aspx?IDRequest=5656",
   "costo": "",
   "como": "Llene sus datos, explique que pide el concepto para un lavadero de motos y adjunte la cédula catastral del local y el código CIIU de la actividad. La respuesta llega al correo."
  },
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Villavicencio",
   "direccion": "Calle 40 # 33-64, piso 6, Centro",
   "telefono": "(608) 671 5824"
  },
  "extra": null,
  "notas": "También se puede revisar en Colombia en Mapas (IGAC); a veces la consulta tarda o dice que no hay información, si pasa intenta tocando otro punto del predio. No encontramos mapa oficial del POT para consultar por dirección. La respuesta puede tardar hasta 30 días hábiles.",
  "verificado": "2026-12-12"
 },
 "50006": {
  "modo": "tramite",
  "mapa": null,
  "tramite": {
   "nombre": "Certificado de uso de suelo comercial – trámite virtual de la Alcaldía de Acacías",
   "url": "https://acacias.gov.co/publicaciones/10232/certificado-de-uso-de-suelo/",
   "costo": "",
   "como": "Escoja 'uso de suelo comercial' (para un negocio) o 'de predios'. Le pide crear cuenta o entrar con GOV.CO; luego llena el formulario y adjunta los papeles."
  },
  "presencial": {
   "oficina": "Secretaría de Planeación y Vivienda – Alcaldía de Acacías",
   "direccion": "Edificio Casa de la Cultura, piso 5, Carrera 15 # 12-56, Centro",
   "telefono": "320 350 9652"
  },
  "extra": null,
  "notas": "Respuesta en unos 8 días hábiles.",
  "verificado": "2026-12-12"
 },
 "50313": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Alcaldía de Granada – Secretaría de Planeación (la ficha SUIT indica atención en la Secretaría de Hacienda)",
   "direccion": "Carrera 14 # 14-80",
   "telefono": "(608) 658 0125"
  },
  "extra": null,
  "notas": "Solo en persona. Tarda unos 5 días hábiles.",
  "verificado": "2026-12-12"
 },
 "50573": {
  "modo": "tramite",
  "mapa": null,
  "tramite": {
   "nombre": "Concepto Uso de Suelo – trámite virtual de la Alcaldía de Puerto López",
   "url": "https://puertolopez-meta.gov.co/gfiles/6/tramitevirtual/",
   "costo": "",
   "como": "Cree una cuenta (registro en línea) o entre con su correo y contraseña; después llene la solicitud del concepto de uso de suelo."
  },
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Puerto López",
   "direccion": "Calle 6 # 4-40",
   "telefono": "(608) 645 1867"
  },
  "extra": null,
  "notas": "El enlace pide iniciar sesión, así que no pudimos ver el formulario por dentro. Tarda unos 15 días hábiles.",
  "verificado": "2026-12-12"
 },
 "85001": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Curadurías Urbanas de Yopal (expiden el concepto); orientación en la Secretaría de Planeación",
   "direccion": "Alcaldía: Diagonal 15 # 15-21, oficina de Planeación",
   "telefono": "(608) 634 5913 ext. 1017"
  },
  "extra": null,
  "notas": "También se puede revisar en Colombia en Mapas (IGAC); a veces la consulta tarda o dice que no hay información, si pasa intenta tocando otro punto del predio. La Alcaldía no tiene el concepto en el SUIT (en ciudades con curaduría lo da la curaduría). En 2022 se anunció consulta en 'Colombia en Mapas' del IGAC para Yopal, pero no pudimos confirmar que siga funcionando.",
  "verificado": "2026-12-12"
 },
 "85010": {
  "modo": "tramite",
  "mapa": null,
  "tramite": {
   "nombre": "Concepto de uso del suelo – plataforma de trámites de la Alcaldía de Aguazul",
   "url": "https://tramites.aguazul-casanare.gov.co/#/tramites/detalle/15",
   "costo": "",
   "como": "Regístrese una sola vez en la plataforma; después pida el concepto, siga el estado y descárguelo ahí mismo."
  },
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Aguazul",
   "direccion": "Calle 11 # 11-35",
   "telefono": "(608) 634 5995"
  },
  "extra": null,
  "notas": "La página carga, pero es una aplicación que no pudimos leer por dentro con nuestras herramientas. La ficha oficial SUIT confirma que es el canal en línea. Tarda unos 15 días hábiles.",
  "verificado": "2026-12-12"
 },
 "81001": {
  "modo": "tramite",
  "mapa": null,
  "tramite": {
   "nombre": "Constancia de uso del suelo – Sistema de Atención al Ciudadano (SAC) de la Alcaldía de Arauca",
   "url": "https://sac2.gestionsecretariasdeeducacion.gov.co/app_Login/?sec=129",
   "costo": "",
   "como": "Cree usuario y contraseña en el SAC y radique la solicitud de constancia de uso del suelo con la dirección del local."
  },
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Arauca",
   "direccion": "Carrera 24 # 18-36",
   "telefono": "(607) 885 3156"
  },
  "extra": null,
  "notas": "Es la ventanilla general de solicitudes de la Alcaldía; así la registra la ficha oficial SUIT. Tarda unos 10 días hábiles.",
  "verificado": "2026-12-12"
 },
 "27001": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación Municipal – Alcaldía de Quibdó",
   "direccion": "Calle 28 # 7-37",
   "telefono": "(604) 671 2175"
  },
  "extra": null,
  "notas": "Solo en persona. Según la ficha SUIT tarda unos 3 días hábiles (dato antiguo).",
  "verificado": "2026-12-12"
 },
 "95001": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de San José del Guaviare (Ventanilla Única)",
   "direccion": "Calle 8 # 23-87, Centro",
   "telefono": "(608) 584 9483 ext. 112-113"
  },
  "extra": null,
  "notas": "La ficha SUIT dice que se puede pedir por PQRS o correo, pero el enlace oficial está roto y el formulario no respondió. Tarda unos 7 días hábiles.",
  "verificado": "2026-12-12"
 },
 "94001": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Infraestructura y Planeación – Alcaldía de Inírida",
   "direccion": "Carrera 7 # 15-50",
   "telefono": "(608) 565 6065"
  },
  "extra": null,
  "notas": "Solo en persona. Tarda unos 10 días hábiles.",
  "verificado": "2026-12-12"
 },
 "97001": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Mitú",
   "direccion": "Calle 14 # 14-29, Centro",
   "telefono": "(608) 564 2074"
  },
  "extra": null,
  "notas": "No hay trámite en línea. También puede escribir a planeacion@mitu-vaupes.gov.co.",
  "verificado": "2026-12-12"
 },
 "99001": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Alcaldía de Puerto Carreño",
   "direccion": "Carrera 9 # 18-87",
   "telefono": "(608) 565 4324"
  },
  "extra": null,
  "notas": "Solo en persona. Costo según la ficha SUIT: 0,3 UVT (unos $15.700), consignado a Rentas Municipales. Tarda unos 8 días hábiles.",
  "verificado": "2026-12-12"
 },
 "76001": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Consulta de uso del suelo – Alcaldía de Cali",
   "url": "https://www.cali.gov.co/tramites/uso-de-suelo/consulta",
   "como": "1) En «Buscar por» escoge «Mapa». 2) En el buscador del mapa (arriba a la derecha) escribe la dirección, por ejemplo «Calle 15 10, Cali», y escoge el barrio en la lista. 3) Toca tu predio en el mapa y luego «Confirmar y cerrar». 4) En «Buscar código CIIU» escribe 4520 y escoge «Mantenimiento y reparación de vehículos automotores». 5) Abajo sale la respuesta: Permitido o No permitido, y el botón para descargar el concepto."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Departamento Administrativo de Planeación Distrital – ventanillas del CAM",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "El concepto que se descarga de esta página tiene validez oficial (Decreto 0036 de 2018). La aplicación vieja usodelsuelo.cali.gov.co está suspendida desde octubre de 2026 por seguridad; use el enlace nuevo. Busque la actividad 'mantenimiento y reparación de vehículos' o 'lavado'.",
  "verificado": "2026-12-12"
 },
 "76520": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Ventanilla Única (radicación también por correo: ventanillaunica@palmira.gov.co)",
   "direccion": "",
   "telefono": ""
  },
  "extra": {
   "nombre": "Trámites de Planeación Palmira (ficha del concepto)",
   "url": "https://tramites.palmira.gov.co/tramites/?subtema=4"
  },
  "notas": "Se pide con el formato EDEFO-021 y el recibo de estampillas; tiene costo y tarda 15 días hábiles. El geovisor de la alcaldía (idep.palmira.gov.co) no carga hoy. La Cámara de Comercio de Palmira (Calle 28 # 31-30) le hace una consulta previa gratis.",
  "verificado": "2026-12-12"
 },
 "76364": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación",
   "direccion": "Carrera 10 # 9-74",
   "telefono": "(602) 519 0969 ext. 1037"
  },
  "extra": null,
  "notas": "Costo según la VUE: $114.400 más estampilla de $12.000. También puede escribir a secretaria.planeacion@jamundi.gov.co. La alcaldía anunció el trámite en línea en 2021, pero no encontramos un enlace directo que funcione.",
  "verificado": "2026-12-12"
 },
 "76892": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación",
   "direccion": "Calle 5 # 4-40, Parque Belalcázar",
   "telefono": "(602) 651 6600"
  },
  "extra": {
   "nombre": "Ficha del trámite – Alcaldía de Yumbo",
   "url": "https://www.yumbo.gov.co/tramites/79/concepto-de-uso-del-suelo/"
  },
  "notas": "La sede electrónica lo marca como trámite presencial. Correo: planeacion@yumbo.gov.co.",
  "verificado": "2026-12-12"
 },
 "76834": {
  "modo": "tramite",
  "mapa": null,
  "tramite": {
   "nombre": "Concepto uso de suelo – Sede electrónica de Tuluá",
   "url": "https://www.tulua.gov.co/tramites/173/concepto-uso-de-suelo/",
   "costo": "",
   "como": "Clic en 'Crear solicitud', cree su cuenta o inicie sesión y llene los datos del predio y de la actividad. Responden en 15 días hábiles."
  },
  "presencial": {
   "oficina": "Planeación Municipal, piso 2",
   "direccion": "Calle 28 # 19-38, Centro Comercial Bicentenario Plaza",
   "telefono": "(602) 233 9300 ext. 6011"
  },
  "extra": null,
  "notas": "El predio debe estar en la cartografía del POT. Si el formulario no le funciona, vaya a Planeación.",
  "verificado": "2026-12-12"
 },
 "76111": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No hay consulta en línea. Para una consulta previa gratis, la Cámara de Comercio de Buga atiende al (602) 237 1123 ext. 117 y 125 o WhatsApp 310 846 1998.",
  "verificado": "2026-12-12"
 },
 "76147": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No hay consulta en línea. Para una consulta previa gratis, la Cámara de Comercio de Cartago atiende al (602) 217 9912 ext. 101 y 123.",
  "verificado": "2026-12-12"
 },
 "76109": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC)",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "Escoja Buenaventura y busque con el número predial (empieza por 76109) o con la dirección del predio para ver el uso del suelo."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Oficina de Planeación y Ordenamiento Territorial, piso 3",
   "direccion": "Edificio CAD, Calle 2 Cra 3, Centro",
   "telefono": ""
  },
  "extra": {
   "nombre": "Colombia en Mapas (IGAC)",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "Menú de consultas → «Uso del suelo» → clic en el predio → pestaña «Régimen de uso»."
  },
  "notas": "La consulta en el mapa es gratis pero es informativa. El certificado oficial se pide y se paga en Planeación (piso 3). Correos: pot@buenaventura.gov.co y arq_planeacion@buenaventura.gov.co.",
  "verificado": "2026-12-12"
 },
 "19001": {
  "modo": "mapa+tramite",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": {
   "nombre": "Uso comercial – Concepto de uso del suelo (Sede electrónica de Popayán)",
   "url": "https://tramites.popayan.gov.co/tramites/45/uso-comercial-concepto-uso-del-suelo/",
   "costo": "",
   "como": "Clic en 'Crear solicitud', llene el formulario y adjunte copia de la cédula del titular y del recibo del predial. La respuesta llega al correo en 15 días hábiles."
  },
  "presencial": {
   "oficina": "Secretaría de Planeación",
   "direccion": "Edificio CAM, Carrera 6 # 4-21",
   "telefono": "(602) 822 0158"
  },
  "extra": null,
  "notas": "También se puede revisar en Colombia en Mapas (IGAC); a veces la consulta tarda o dice que no hay información, si pasa intenta tocando otro punto del predio. Es 'parcialmente en línea': se pide por internet y la respuesta llega al correo. Para una consulta previa gratis, la Cámara de Comercio del Cauca atiende al (602) 824 3625 ext. 101-103.",
  "verificado": "2026-12-12"
 },
 "19698": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación, Ordenamiento Territorial y Vivienda de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No encontramos consulta ni trámite en línea, y el municipio no está en la VUE. Toca ir a la alcaldía.",
  "verificado": "2026-12-12"
 },
 "52001": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Sede CAM Anganoy, Los Rosales II",
   "direccion": "",
   "telefono": ""
  },
  "extra": {
   "nombre": "Geoportal Pasto – conceptos (caído al verificar)",
   "url": "https://geoportal.pasto.gov.co/conceptos/"
  },
  "notas": "La ficha oficial dice que el trámite es presencial y responden en 10 días hábiles. El geoportal de conceptos (geoportal.pasto.gov.co/conceptos) abre, pero su servidor de mapas está caído hoy; cuando vuelva sirve para consultar.",
  "verificado": "2026-12-12"
 },
 "52356": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Subsecretaría de Ordenamiento Territorial (Planeación)",
   "direccion": "Carrera 6 # 8-75, Plaza 20 de Julio, Edificio CAM",
   "telefono": "(602) 773 2484"
  },
  "extra": {
   "nombre": "Ficha del trámite – Alcaldía de Ipiales",
   "url": "https://tramites.alcaldiadeipiales.gov.co/tramites/99/certificado-de-uso-de-suelos-para-establecimiento-comercial-subsecretaria-de-ordenamiento-territorial/"
  },
  "notas": "Certificado de uso de suelos para establecimiento comercial: $74.000 en total, pagados en Hacienda; sale en 2 días hábiles. Lleve copia del predial o del certificado anterior.",
  "verificado": "2026-12-12"
 },
 "52835": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía distrital",
   "direccion": "",
   "telefono": ""
  },
  "extra": {
   "nombre": "Colombia en Mapas (IGAC) – por confirmar",
   "url": "https://www.colombiaenmapas.gov.co/"
  },
  "notas": "También se puede revisar en Colombia en Mapas (IGAC); a veces la consulta tarda o dice que no hay información, si pasa intenta tocando otro punto del predio. No hay herramienta propia en línea. La VUE remite a Colombia en Mapas (IGAC), pero no pudimos confirmar que muestre el uso del suelo de Tumaco.",
  "verificado": "2026-12-12"
 },
 "41001": {
  "modo": "tramite",
  "mapa": null,
  "tramite": {
   "nombre": "Radicación en línea – Ventanilla PQRSD de la Alcaldía de Neiva",
   "url": "https://controldoc.alcaldianeiva.gov.co/ControlDocPqrsd",
   "costo": "",
   "como": "Radique una solicitud dirigida al Departamento Administrativo de Planeación pidiendo el 'concepto de uso del suelo', con la dirección del predio y la actividad (lavadero de motos)."
  },
  "presencial": {
   "oficina": "Departamento Administrativo de Planeación",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "La alcaldía lo tiene como trámite parcialmente en línea: se radica por internet. Para una consulta previa gratis, la Cámara de Comercio del Huila atiende al (608) 871 3666 opción 1+5.",
  "verificado": "2026-12-12"
 },
 "41551": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación",
   "direccion": "Carrera 3 # 4-78, Centro (alcaldía)",
   "telefono": ""
  },
  "extra": null,
  "notas": "No hay consulta en línea. Puede escribir a secretariaplaneacion@alcaldiapitalito.gov.co.",
  "verificado": "2026-12-12"
 },
 "41298": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Departamento/Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No hay consulta en línea. Para una consulta previa gratis, la Cámara de Comercio del Huila, sede Garzón: (608) 871 3666 opción 1+5 o WhatsApp 315 936 2959.",
  "verificado": "2026-12-12"
 },
 "73001": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación – Dirección de Información y Aplicación de la Norma Urbanística (DIANU)",
   "direccion": "",
   "telefono": "(608) 261 9099"
  },
  "extra": null,
  "notas": "Se pide con el 'formato único de trámites' y se radica en físico o al correo planeacion@ibague.gov.co. La alcaldía dice que los trámites de Planeación son gratis. Los enlaces de mapa y solicitud en línea que publica la alcaldía no cargan.",
  "verificado": "2026-12-12"
 },
 "73268": {
  "modo": "presencial",
  "mapa": null,
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación, Infraestructura y Medio Ambiente",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "No hay consulta en línea. Para una consulta previa gratis, la Cámara de Comercio del Sur y Oriente del Tolima atiende al (608) 248 5377 ext. 107 y 108.",
  "verificado": "2026-12-12"
 },
 "18001": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación e Infraestructura",
   "direccion": "Carrera 12 con Calle 15, Centro (alcaldía)",
   "telefono": ""
  },
  "extra": null,
  "notas": "También se puede revisar en Colombia en Mapas (IGAC); a veces la consulta tarda o dice que no hay información, si pasa intenta tocando otro punto del predio. No hay consulta en línea. Para una consulta previa gratis, la Cámara de Comercio de Florencia atiende al (608) 435 3939 ext. 101.",
  "verificado": "2026-12-12"
 },
 "86001": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Oficina de Planeación de la alcaldía",
   "direccion": "Calle 7 # 6-42, Centro (Palacio Municipal)",
   "telefono": ""
  },
  "extra": null,
  "notas": "También se puede revisar en Colombia en Mapas (IGAC); a veces la consulta tarda o dice que no hay información, si pasa intenta tocando otro punto del predio. No hay consulta en línea. Correo: planeacion@mocoa-putumayo.gov.co. Consulta previa gratis en la Cámara de Comercio del Putumayo, sede Mocoa: (608) 429 5345.",
  "verificado": "2026-12-12"
 },
 "91001": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación e Infraestructura Física",
   "direccion": "",
   "telefono": "(608) 592 7590"
  },
  "extra": {
   "nombre": "Colombia en Mapas (IGAC) – por confirmar",
   "url": "https://www.colombiaenmapas.gov.co/"
  },
  "notas": "También se puede revisar en Colombia en Mapas (IGAC); a veces la consulta tarda o dice que no hay información, si pasa intenta tocando otro punto del predio. No hay herramienta propia en línea. La VUE remite a Colombia en Mapas (IGAC), pero no pudimos confirmar que muestre el uso del suelo de Leticia.",
  "verificado": "2026-12-12"
 },
 "15114": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "La consulta en línea es del IGAC y es informativa: para el papel oficial pide el concepto en la Secretaría de Planeación.",
  "verificado": "2026-12-12"
 },
 "15215": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "La consulta en línea es del IGAC y es informativa: para el papel oficial pide el concepto en la Secretaría de Planeación.",
  "verificado": "2026-12-12"
 },
 "15092": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "La consulta en línea es del IGAC y es informativa: para el papel oficial pide el concepto en la Secretaría de Planeación.",
  "verificado": "2026-12-12"
 },
 "15790": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "La consulta en línea es del IGAC y es informativa: para el papel oficial pide el concepto en la Secretaría de Planeación.",
  "verificado": "2026-12-12"
 },
 "15757": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "La consulta en línea es del IGAC y es informativa: para el papel oficial pide el concepto en la Secretaría de Planeación.",
  "verificado": "2026-12-12"
 },
 "15537": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "La consulta en línea es del IGAC y es informativa: para el papel oficial pide el concepto en la Secretaría de Planeación.",
  "verificado": "2026-12-12"
 },
 "15723": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "La consulta en línea es del IGAC y es informativa: para el papel oficial pide el concepto en la Secretaría de Planeación.",
  "verificado": "2026-12-12"
 },
 "15755": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "La consulta en línea es del IGAC y es informativa: para el papel oficial pide el concepto en la Secretaría de Planeación.",
  "verificado": "2026-12-12"
 },
 "19845": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "La consulta en línea es del IGAC y es informativa: para el papel oficial pide el concepto en la Secretaría de Planeación.",
  "verificado": "2026-12-12"
 },
 "25322": {
  "modo": "mapa",
  "mapa": {
   "nombre": "Colombia en Mapas (IGAC) – Consulta uso del suelo",
   "url": "https://www.colombiaenmapas.gov.co/",
   "como": "1) Acepta los términos y cierra la bienvenida. 2) Arriba, en el menú de consultas, escoge «Uso del suelo». 3) Acércate a tu municipio y haz clic sobre tu predio (o escribe sus coordenadas en «Coordenada» con WGS 84). 4) Abre la pestaña «Régimen de uso»: sale el área de actividad y la lista de usos permitidos y condicionados con su código CIIU. Busca el 4520 (mantenimiento y reparación de vehículos); si no aparece, no está permitido."
  },
  "tramite": null,
  "presencial": {
   "oficina": "Secretaría de Planeación de la alcaldía",
   "direccion": "",
   "telefono": ""
  },
  "extra": null,
  "notas": "La consulta en línea es del IGAC y es informativa: para el papel oficial pide el concepto en la Secretaría de Planeación.",
  "verificado": "2026-12-12"
 }
};
