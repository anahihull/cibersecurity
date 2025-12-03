export interface Email {
  id: string
  from: string
  fromEmail: string
  subject: string
  preview: string
  fullContent: string
  isPhishing: boolean
  redFlags: string[]
  timestamp: string
  hasAttachment?: boolean
  attachmentName?: string
  links?: { text: string; url: string }[]
}

export interface URLAnalysis {
  id: string
  displayUrl: string
  actualUrl: string
  description: string
  isSafe: boolean
  explanation: string
  redFlags: string[]
}

export interface DragDropItem {
  id: string
  type: "email" | "sms" | "webpage"
  content: string
  from?: string
  isPhishing: boolean
  explanation: string
}

export interface Lab {
  id: string
  title: string
  description: string
  href: string
}

export const simulatedEmails: Email[] = [
  {
    id: "email-1",
    from: "Soporte UABC",
    fromEmail: "soporte@uabc-seguridad.com",
    subject: "URGENTE: Verificación de Cuenta Requerida",
    preview: "Su cuenta será suspendida en 24 horas si no verifica sus datos...",
    fullContent: `Estimado usuario,

Hemos detectado actividad inusual en su cuenta institucional de UABC.

Por medidas de seguridad, su cuenta será SUSPENDIDA en las próximas 24 horas si no completa el proceso de verificación.

Haga clic en el siguiente enlace para verificar su identidad:
http://bit.ly/uabc-verify-2024

Este proceso solo tomará 2 minutos.

Atentamente,
Equipo de Seguridad UABC`,
    timestamp: "Hace 2 horas",
    isPhishing: true,
    hasAttachment: false,
    links: [{ text: "Verificar cuenta", url: "http://bit.ly/uabc-verify-2024" }],
    redFlags: [
      "Dominio incorrecto: uabc-seguridad.com (debe ser uabc.edu.mx)",
      'Urgencia artificial: "24 horas"',
      "Enlace acortado sospechoso (bit.ly)",
      "Amenaza de suspensión de cuenta",
      'Saludo genérico "Estimado usuario"',
      "UABC nunca solicita verificación por correo",
    ],
  },
  {
    id: "email-2",
    from: "Recursos Humanos",
    fromEmail: "rh@uabc.edu.mx",
    subject: "Actualización de Políticas Institucionales",
    preview: "Les informamos sobre las nuevas políticas de trabajo...",
    fullContent: `Estimados colaboradores,

Les informamos que hemos actualizado nuestras políticas institucionales para el ciclo 2025.

Las actualizaciones incluyen:
- Políticas de trabajo remoto
- Procedimientos de solicitud de vacaciones
- Protocolos de seguridad

Pueden consultar el documento completo en el portal oficial de UABC: https://portal.uabc.edu.mx/politicas

Para cualquier duda, pueden contactar a Recursos Humanos.

Saludos cordiales,
Departamento de Recursos Humanos
Universidad Autónoma de Baja California`,
    timestamp: "Hace 1 día",
    isPhishing: false,
    hasAttachment: false,
    links: [{ text: "Portal de políticas", url: "https://portal.uabc.edu.mx/politicas" }],
    redFlags: [],
  },
  {
    id: "email-3",
    from: "Premio Nacional",
    fromEmail: "premios@sorteo-nacional.net",
    subject: "¡FELICIDADES! Has Ganado $50,000 MXN",
    preview: "Tu correo ha sido seleccionado en nuestro sorteo anual...",
    fullContent: `¡FELICIDADES!

Tu correo electrónico ha sido seleccionado como GANADOR en nuestro sorteo anual.

Has ganado: $50,000 PESOS MEXICANOS

Para reclamar tu premio, necesitas:
1. Enviar copia de tu INE
2. Comprobante de domicilio
3. Realizar un depósito de $2,500 MXN para gastos administrativos

Tienes 48 HORAS para reclamar o el premio pasará al siguiente ganador.

Responde a este correo con tus datos.

Departamento de Premios`,
    timestamp: "Hace 3 horas",
    isPhishing: true,
    hasAttachment: false,
    redFlags: [
      "Dominio sospechoso: sorteo-nacional.net",
      "Premio no solicitado",
      "Solicita información personal sensible (INE)",
      'Requiere pago anticipado para "gastos"',
      "Urgencia extrema (48 horas)",
      "Tácticas de presión",
      "Ninguna organización legítima solicita pago para entregar premios",
    ],
  },
  {
    id: "email-4",
    from: "Microsoft Security",
    fromEmail: "security@microsoft-alert.com",
    subject: "ALERTA: 5 Virus Detectados en su PC",
    preview: "Hemos detectado actividad maliciosa en su computadora...",
    fullContent: `ALERTA DE SEGURIDAD

Hemos detectado 5 VIRUS CRÍTICOS en su computadora.

Virus detectados:
- Trojan.Generic.KD.123456
- Malware.Ransomware.X
- Spyware.Keylogger.Z

Su computadora será BLOQUEADA en 2 horas si no toma acción inmediata.

DESCARGUE nuestro antivirus de emergencia:
http://microsoft-secure.download.ru/antivirus.exe

Este software eliminará todas las amenazas automáticamente.

Soporte Técnico Microsoft
Centro de Seguridad`,
    timestamp: "Hace 30 minutos",
    isPhishing: true,
    hasAttachment: true,
    attachmentName: "antivirus_install.exe",
    links: [{ text: "Descargar antivirus", url: "http://microsoft-secure.download.ru/antivirus.exe" }],
    redFlags: [
      "Dominio FALSO: microsoft-alert.com",
      "Microsoft NUNCA envía alertas de virus por correo",
      "Archivo ejecutable malicioso (.exe)",
      "URL con dominio extranjero sospechoso (.ru)",
      "Urgencia extrema (2 horas)",
      "Nombres de virus genéricos inventados",
      "Descarga de software no solicitado",
    ],
  },
  {
    id: "email-5",
    from: "Coordinación Académica",
    fromEmail: "academica@uabc.edu.mx",
    subject: "Invitación: Congreso Internacional 2025",
    preview: "Nos complace invitarle al Congreso Internacional de Educación...",
    fullContent: `Estimado Dr. Pérez,

Nos complace invitarle al Congreso Internacional de Educación Superior que se llevará a cabo del 15 al 17 de marzo de 2025 en nuestras instalaciones.

Temas principales:
- Innovación educativa
- Tecnologías en el aula
- Investigación académica

Para más información y registro:
https://congreso2025.uabc.edu.mx

Puede confirmar su asistencia respondiendo a este correo o registrándose directamente en el portal.

Saludos cordiales,
Comité Organizador
Coordinación Académica UABC
Tel: (686) 841-8100 ext. 1234`,
    timestamp: "Hace 2 días",
    isPhishing: false,
    hasAttachment: false,
    links: [{ text: "Registro al congreso", url: "https://congreso2025.uabc.edu.mx" }],
    redFlags: [],
  },
  {
    id: "email-6",
    from: "FedEx México",
    fromEmail: "entregas@fedex-mx.net",
    subject: "Paquete Retenido - Pago Requerido",
    preview: "Su paquete #FDX892374 está retenido en aduana...",
    fullContent: `Estimado cliente,

Su paquete con número de rastreo FDX892374 está retenido en nuestra oficina de aduana.

Para liberar su paquete, debe pagar una tarifa de $850 MXN.

Realice el pago aquí:
https://fedex-pagos.net/liberar/FDX892374

Si no realiza el pago en 24 horas, el paquete será devuelto al remitente.

Departamento de Entregas
FedEx México`,
    timestamp: "Hace 5 horas",
    isPhishing: true,
    hasAttachment: false,
    links: [{ text: "Pagar ahora", url: "https://fedex-pagos.net/liberar/FDX892374" }],
    redFlags: [
      "Dominio NO oficial: fedex-mx.net (debe ser fedex.com)",
      "Solicitud de pago por enlace externo",
      "No tienes paquetes pendientes",
      "Urgencia artificial (24 horas)",
      "URL de pago sospechosa (fedex-pagos.net)",
      "FedEx comunica por su plataforma oficial, no por correo directo",
    ],
  },
]

export const urlSamples: URLAnalysis[] = [
  {
    id: "url-1",
    displayUrl: "https://www.uabc.edu.mx",
    actualUrl: "https://www.uabc.edu.mx",
    description: "Portal oficial de UABC",
    isSafe: true,
    explanation:
      "Este es el dominio oficial de la Universidad Autónoma de Baja California. Tiene HTTPS, el dominio es correcto (.edu.mx es para instituciones educativas mexicanas).",
    redFlags: [],
  },
  {
    id: "url-2",
    displayUrl: "Portal UABC",
    actualUrl: "https://uabc-login.com/portal",
    description: 'El texto del enlace dice "Portal UABC" pero la URL real es diferente',
    isSafe: false,
    explanation:
      "El texto del enlace es engañoso. La URL real (uabc-login.com) NO es el dominio oficial de UABC. Los atacantes ocultan URLs maliciosas detrás de texto confiable.",
    redFlags: [
      "Dominio incorrecto: uabc-login.com",
      "Texto del enlace engañoso",
      "Intento de suplantación del portal oficial",
    ],
  },
  {
    id: "url-3",
    displayUrl: "https://iniciosesion-uabc.com",
    actualUrl: "https://iniciosesion-uabc.com",
    description: "Página que simula ser el inicio de sesión de UABC",
    isSafe: false,
    explanation:
      "Aunque tiene HTTPS, el dominio es FALSO. El dominio oficial es uabc.edu.mx, no iniciosesion-uabc.com. Esta es una página clonada para robar credenciales.",
    redFlags: [
      "Dominio falso: iniciosesion-uabc.com",
      "Simula ser página oficial",
      "HTTPS no garantiza legitimidad",
      "Diseñado para robar credenciales",
    ],
  },
  {
    id: "url-4",
    displayUrl: "http://bit.ly/uabc-verify",
    actualUrl: "http://uabc-secure-login.ru/verify.php",
    description: "Enlace acortado que oculta la URL real",
    isSafe: false,
    explanation:
      "Los enlaces acortados (bit.ly, tinyurl, etc.) ocultan la URL real. En este caso, redirige a un dominio extranjero sospechoso (.ru) que no tiene relación con UABC.",
    redFlags: [
      "Enlace acortado oculta destino real",
      "Destino final: dominio .ru sospechoso",
      "No es el dominio oficial de UABC",
      "Sin HTTPS (http en lugar de https)",
    ],
  },
  {
    id: "url-5",
    displayUrl: "https://portal.uabc.edu.mx/login",
    actualUrl: "https://portal.uabc.edu.mx/login",
    description: "Página de inicio de sesión del portal estudiantil",
    isSafe: true,
    explanation:
      "Esta es una URL legítima. El dominio es correcto (uabc.edu.mx), tiene HTTPS, y es una ruta válida del portal oficial de UABC.",
    redFlags: [],
  },
  {
    id: "url-6",
    displayUrl: "https://www.uabc.com.mx",
    actualUrl: "https://www.uabc.com.mx",
    description: "Similar al dominio oficial pero con terminación diferente",
    isSafe: false,
    explanation:
      "El dominio oficial de UABC termina en .edu.mx, NO en .com.mx. Esta es una táctica común: registrar dominios similares para confundir a las víctimas.",
    redFlags: [
      "Terminación incorrecta: .com.mx en lugar de .edu.mx",
      "Intento de confundir con dominio similar",
      "NO es el dominio oficial",
    ],
  },
  {
    id: "url-7",
    displayUrl: "Descargar documento",
    actualUrl: "https://dropbox-secure.download.exe",
    description: "Enlace que dice descargar documento pero es un archivo ejecutable",
    isSafe: false,
    explanation:
      "EXTREMADAMENTE PELIGROSO. El enlace termina en .exe, indicando que descargará un archivo ejecutable (programa) que puede contener malware. Nunca descargues archivos .exe de enlaces en correos.",
    redFlags: [
      "URL termina en .exe (archivo ejecutable)",
      'Texto engañoso: "Descargar documento"',
      "Altamente probable que contenga malware",
      "Dominio sospechoso: dropbox-secure.download",
    ],
  },
  {
    id: "url-8",
    displayUrl: "https://office365.microsoft.com",
    actualUrl: "https://office365.microsoft.com",
    description: "Portal oficial de Microsoft Office 365",
    isSafe: true,
    explanation:
      "Este es el dominio legítimo de Microsoft Office 365. El dominio es correcto (microsoft.com), tiene HTTPS y es ampliamente reconocido como oficial.",
    redFlags: [],
  },
]

export const dragDropScenarios: DragDropItem[] = [
  {
    id: "dd-1",
    type: "email",
    content: 'De: rh@uabc.edu.mx - "Reunión general el viernes a las 10:00 AM en el auditorio principal"',
    from: "rh@uabc.edu.mx",
    isPhishing: false,
    explanation: "LEGÍTIMO: Dominio oficial de UABC, comunicación normal de trabajo sin solicitudes sospechosas.",
  },
  {
    id: "dd-2",
    type: "email",
    content: 'De: soporte@uabc-support.com - "Su cuenta expira HOY. Verifique ahora: bit.ly/verify123"',
    from: "soporte@uabc-support.com",
    isPhishing: true,
    explanation: "PHISHING: Dominio falso (uabc-support.com), urgencia artificial, enlace acortado sospechoso.",
  },
  {
    id: "dd-3",
    type: "sms",
    content: "BANCO: Su tarjeta fue bloqueada. Ingrese a http://mi-banco.xyz para desbloquear",
    isPhishing: true,
    explanation: "PHISHING (Smishing): Los bancos NO envían SMS con enlaces. Dominio sospechoso (.xyz).",
  },
  {
    id: "dd-4",
    type: "email",
    content: 'De: premios@loteria.win - "¡Ganaste $100,000! Envía tu INE y $500 para gastos"',
    from: "premios@loteria.win",
    isPhishing: true,
    explanation: "PHISHING: Premio no solicitado, solicita documentos personales y dinero. Dominio sospechoso (.win).",
  },
  {
    id: "dd-5",
    type: "email",
    content: 'De: biblioteca@uabc.edu.mx - "Recordatorio: Su libro vence el 20 de febrero. Renueve en línea"',
    from: "biblioteca@uabc.edu.mx",
    isPhishing: false,
    explanation: "LEGÍTIMO: Dominio oficial, comunicación normal de la biblioteca sin solicitudes sospechosas.",
  },
  {
    id: "dd-6",
    type: "sms",
    content: "FEDEX: Paquete retenido. Pague $750 en wa.me/fedex-mexico para liberar",
    isPhishing: true,
    explanation: "PHISHING (Smishing): FedEx no solicita pagos por WhatsApp. URL sospechosa.",
  },
  {
    id: "dd-7",
    type: "email",
    content: 'De: director@uabc.edu.mx - "URGENTE: Transfiera $50,000 a esta cuenta para proveedor. Confidencial"',
    from: "director@uabc.edu.mx",
    isPhishing: true,
    explanation:
      "PHISHING (BEC): Aunque el dominio parezca oficial, esta es una cuenta comprometida o suplantada. Las transferencias NUNCA se solicitan por correo sin verificación.",
  },
  {
    id: "dd-8",
    type: "webpage",
    content: "URL: https://iniciosesion-uabc.com - Página idéntica al portal UABC solicitando usuario y contraseña",
    isPhishing: true,
    explanation:
      "PHISHING: Dominio falso (iniciosesion-uabc.com). El oficial es uabc.edu.mx. Página clonada para robar credenciales.",
  },
]

export const labs: Lab[] = [
  {
    id: "inbox",
    title: "Bandeja de Entrada Simulada",
    description: "Analiza correos electrónicos y determina cuáles son phishing",
    href: "/laboratorio/inbox",
  },
  {
    id: "url-analysis",
    title: "Análisis de URLs",
    description: "Aprende a identificar enlaces maliciosos y páginas falsas",
    href: "/laboratorio/url-analysis",
  },
  {
    id: "drag-drop",
    title: "Ejercicio de Clasificación",
    description: "Arrastra correos a las categorías correctas: legítimo o phishing",
    href: "/laboratorio/drag-drop",
  },
  {
    id: "time-challenge",
    title: "Desafío Contrarreloj",
    description: "¡Identifica phishing rápidamente en 60 segundos!",
    href: "/laboratorio/time-challenge",
  },
]
