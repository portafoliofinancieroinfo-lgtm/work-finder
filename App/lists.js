// Listas válidas del CRM, una sola copia: la página las usa como window.LISTAS y cli.py las lee como JSON.
// Por eso lo que va entre las llaves de afuera debe ser JSON estricto (comillas dobles, sin comentarios ni coma final).
window.LISTAS = {
  "ETAPAS": [
    ["descubierta", "Descubierta"], ["por_aprobar", "Por aprobar"], ["aprobada", "Aprobada"],
    ["postulada", "Postulada"], ["hv_vista", "HV vista"], ["en_proceso", "En proceso"],
    ["oferta", "Oferta"], ["cerrada", "Cerrada"]
  ],
  "RESULTADOS": {
    "contratado": "Contratado", "no_seleccionado": "No seleccionado", "finalizado": "Proceso finalizado",
    "sin_respuesta": "Sin respuesta", "vacante_cerrada": "Vacante cerrada", "descartada": "Descartada", "archivada": "Archivada"
  },
  "ALERTAS": {
    "posible_estafa": ["Posible estafa", "bad"], "conflicto_estado": ["Estado en conflicto", "bad"],
    "vacante_cerrada": ["Vacante ya cerrada", "due"], "verificar_dominio": ["Verificar dominio", "due"],
    "verificar_empresa": ["Verificar empresa", "due"], "verificar_modalidad": ["Verificar modalidad", "due"],
    "preguntas_pendientes": ["Preguntas pendientes", "due"], "entrevista_declinada": ["Entrevista declinada", "due"],
    "no_aplica": ["No aplica", "bad"]
  },
  "TIPOS_HIST": {
    "postulacion": "Postulación", "correo_enviado": "Correo enviado", "respuesta": "Respuesta", "entrevista": "Entrevista",
    "cambio_etapa": "Etapa", "nota": "Nota", "llamada": "Llamada", "accion": "Acción"
  },
  "MODALIDADES": [["remoto", "Remoto"], ["hibrido", "Híbrido"], ["presencial", "Presencial"], ["no_especificado", "No especificada"]],
  "CONTRATOS": [["tiempo_completo", "Tiempo completo"], ["parcial", "Medio tiempo o por servicio"]],
  "SIN_NOVEDAD": "Sin contacto directo"
};
