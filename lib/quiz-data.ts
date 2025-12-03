export interface QuizQuestion {
  id: string
  type: "multiple-choice" | "true-false" | "image-identification"
  question: string
  description?: string
  options?: string[]
  correctAnswer: number | number[]
  explanation: string
  imageUrl?: string
  redFlags?: string[]
}

export interface Quiz {
  id: string
  moduleId: string
  title: string
  description: string
  passingScore: number
  questions: QuizQuestion[]
}

export const quizzes: Quiz[] = [
  {
    id: "quiz-basico",
    moduleId: "que-es-phishing",
    title: "Evaluación: Fundamentos del Phishing",
    description: "Evalúa tus conocimientos básicos sobre phishing",
    passingScore: 70,
    questions: [
      {
        id: "q1",
        type: "multiple-choice",
        question: "¿Qué es el phishing?",
        options: [
          "Un virus que daña tu computadora",
          "Una técnica para engañar a las personas y robar información confidencial",
          "Un programa antivirus",
          "Una aplicación de mensajería",
        ],
        correctAnswer: 1,
        explanation:
          "El phishing es una técnica de ingeniería social que busca engañar a las personas para obtener información confidencial como contraseñas, datos bancarios o información personal.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        question: "¿Cuál de las siguientes es una señal de alerta de un correo de phishing?",
        options: [
          "El correo viene de un remitente conocido",
          "El correo solicita información personal urgentemente",
          "El correo tiene buena ortografía",
          "El correo incluye tu nombre completo",
        ],
        correctAnswer: 1,
        explanation:
          "Los correos de phishing frecuentemente crean urgencia artificial para que actúes sin pensar. Las instituciones legítimas NUNCA solicitan información confidencial por correo.",
      },
      {
        id: "q3",
        type: "true-false",
        question: "Es seguro hacer clic en un enlace de un correo si parece venir de mi banco.",
        options: ["Verdadero", "Falso"],
        correctAnswer: 1,
        explanation:
          "FALSO. Siempre debes verificar cuidadosamente el remitente y la URL. Los atacantes pueden falsificar correos que parecen legítimos. Es mejor acceder al sitio de tu banco escribiendo la URL directamente en el navegador.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        question: "¿Qué debes hacer si recibes un correo sospechoso?",
        options: [
          "Hacer clic en el enlace para verificar si es real",
          "Responder al correo pidiendo confirmación",
          "Eliminarlo y reportarlo al departamento de TI",
          "Reenviarlo a todos tus contactos",
        ],
        correctAnswer: 2,
        explanation:
          "Lo correcto es eliminar el correo y reportarlo al departamento de TI o seguridad de tu organización. Nunca hagas clic en enlaces ni respondas a correos sospechosos.",
      },
      {
        id: "q5",
        type: "multiple-choice",
        question: "¿Por qué canal es MÁS probable recibir un ataque de phishing?",
        options: [
          "Llamadas telefónicas únicamente",
          "Solo por redes sociales",
          "Correo electrónico es el más común",
          "Únicamente por SMS",
        ],
        correctAnswer: 2,
        explanation:
          "El correo electrónico es el canal más utilizado para ataques de phishing, aunque también pueden ocurrir por SMS (smishing), llamadas (vishing) y redes sociales.",
      },
    ],
  },
  {
    id: "quiz-correo",
    moduleId: "phishing-correo",
    title: "Evaluación: Phishing por Correo",
    description: "Identifica señales de alerta en correos electrónicos",
    passingScore: 70,
    questions: [
      {
        id: "q1",
        type: "image-identification",
        question: "Analiza este correo electrónico. ¿Es phishing o legítimo?",
        description:
          "De: soporte@uabc-seguridad.com\nAsunto: URGENTE - Verificación de Cuenta\n\nEstimado usuario,\n\nSu cuenta será suspendida en 24 horas si no verifica sus datos.\nHaga clic aquí: http://bit.ly/uabc-verify\n\nAtentamente,\nEquipo de Seguridad UABC",
        options: ["Correo legítimo", "Intento de phishing"],
        correctAnswer: 1,
        explanation:
          "Este es un claro intento de phishing. Señales: dominio incorrecto (uabc-seguridad.com vs uabc.edu.mx), urgencia artificial, enlace acortado sospechoso, y solicitud de verificación no solicitada.",
        redFlags: [
          "Dominio falso: uabc-seguridad.com",
          "Urgencia artificial (24 horas)",
          "Enlace acortado sospechoso (bit.ly)",
          'Saludo genérico "Estimado usuario"',
        ],
      },
      {
        id: "q2",
        type: "multiple-choice",
        question: "¿Cuál es la mejor forma de verificar si un enlace es seguro?",
        options: [
          "Hacer clic y ver a dónde te lleva",
          "Pasar el cursor sobre el enlace sin hacer clic para ver la URL real",
          "Confiar en el texto del enlace",
          "Hacer clic si viene de un correo conocido",
        ],
        correctAnswer: 1,
        explanation:
          "La forma más segura es pasar el cursor sobre el enlace sin hacer clic para ver la URL completa en la parte inferior del navegador. Esto te permite verificar si el dominio es legítimo.",
      },
      {
        id: "q3",
        type: "multiple-choice",
        question: "Un correo dice ser de UABC pero viene de @uabc.com.mx. ¿Es confiable?",
        options: [
          "Sí, es el dominio correcto",
          "No, el dominio oficial es @uabc.edu.mx",
          "Sí, ambos dominios son válidos",
          "No importa el dominio",
        ],
        correctAnswer: 1,
        explanation:
          "El dominio oficial de UABC es @uabc.edu.mx. Cualquier variación como @uabc.com.mx, @uabc-mx.com o similares son sospechosas y probablemente fraudulentas.",
      },
      {
        id: "q4",
        type: "true-false",
        question: "Los archivos adjuntos con extensión .exe, .zip o .scr son generalmente seguros de abrir.",
        options: ["Verdadero", "Falso"],
        correctAnswer: 1,
        explanation:
          "FALSO. Estos tipos de archivos pueden contener malware. Nunca abras archivos ejecutables (.exe, .scr, .bat) de remitentes desconocidos, y ten mucho cuidado con archivos comprimidos (.zip, .rar).",
      },
      {
        id: "q5",
        type: "multiple-choice",
        question: 'Recibes un correo con el asunto "Has ganado un premio". ¿Qué haces?',
        options: [
          "Hago clic inmediatamente para reclamar el premio",
          "Lo elimino, es probablemente phishing",
          "Respondo preguntando qué premio es",
          "Descargo el archivo adjunto para ver más información",
        ],
        correctAnswer: 1,
        explanation:
          "Los correos de premios no solicitados son casi siempre phishing. Las organizaciones legítimas no notifican premios por correo de esta manera. Elimina estos correos y repórtalos.",
      },
    ],
  },
  {
    id: "quiz-avanzado",
    moduleId: "tecnicas-avanzadas",
    title: "Evaluación Avanzada: Ataques Sofisticados",
    description: "Pon a prueba tu capacidad para detectar ataques complejos",
    passingScore: 80,
    questions: [
      {
        id: "q1",
        type: "multiple-choice",
        question: "¿Qué es el Spear Phishing?",
        options: [
          "Phishing masivo enviado a miles de personas",
          "Phishing dirigido a una persona específica con información personalizada",
          "Phishing que usa solo imágenes",
          "Phishing por llamadas telefónicas",
        ],
        correctAnswer: 1,
        explanation:
          "El Spear Phishing es un ataque dirigido y personalizado. Los atacantes investigan a la víctima específica y usan información real para hacer el ataque más convincente.",
      },
      {
        id: "q2",
        type: "multiple-choice",
        question: 'Recibes un correo de tu "jefe" pidiendo una transferencia urgente. ¿Qué haces?',
        options: [
          "Realizo la transferencia inmediatamente",
          "Verifico por otro canal (teléfono, presencial) antes de actuar",
          "Respondo al correo pidiendo confirmación",
          "Ignoro el correo",
        ],
        correctAnswer: 1,
        explanation:
          "Este es un ejemplo de Business Email Compromise (BEC). SIEMPRE verifica solicitudes inusuales de transferencias o información sensible por otro canal de comunicación.",
      },
      {
        id: "q3",
        type: "true-false",
        question: "Un sitio web con HTTPS (candado) es siempre seguro y legítimo.",
        options: ["Verdadero", "Falso"],
        correctAnswer: 1,
        explanation:
          "FALSO. HTTPS solo significa que la conexión está cifrada, pero los sitios de phishing también pueden tener HTTPS. Debes verificar también que el dominio sea correcto.",
      },
      {
        id: "q4",
        type: "multiple-choice",
        question: "¿Qué es el Clone Phishing?",
        options: [
          "Duplicar tu cuenta de correo",
          "Crear una copia de un correo legítimo pero modificando los enlaces",
          "Clonar tu computadora",
          "Enviar múltiples correos idénticos",
        ],
        correctAnswer: 1,
        explanation:
          "El Clone Phishing toma un correo legítimo que recibiste anteriormente, lo copia casi exactamente, pero modifica los enlaces para dirigirlos a sitios maliciosos. Es muy difícil de detectar.",
      },
      {
        id: "q5",
        type: "image-identification",
        question: "Un proveedor envía un correo solicitando actualizar datos bancarios. ¿Es sospechoso?",
        description:
          "De: contacto@proveedorlegitimo.com\nAsunto: Actualización de Datos Bancarios\n\nEstimado cliente,\n\nHemos cambiado de banco. Por favor actualice nuestros datos de pago para futuras transacciones.\nNueva cuenta: 1234567890\nBanco: XYZ\n\nSaludos cordiales",
        options: ["No es sospechoso, es información normal", "Es sospechoso y requiere verificación adicional"],
        correctAnswer: 1,
        explanation:
          "Es MUY sospechoso. Los cambios de datos bancarios deben verificarse SIEMPRE por teléfono o presencialmente. Esta es una táctica común de BEC donde comprometen cuentas de correo de proveedores.",
        redFlags: [
          "Cambio de información bancaria por correo",
          "No sigue proceso formal de cambio",
          "Puede ser cuenta de correo comprometida",
          "Requiere verificación inmediata por otro canal",
        ],
      },
      {
        id: "q6",
        type: "multiple-choice",
        question: "¿Cuál es la MEJOR protección contra phishing?",
        options: [
          "Confiar en tu instinto",
          "Educación continua y verificación de múltiples factores",
          "Usar solo antivirus",
          "No abrir ningún correo",
        ],
        correctAnswer: 1,
        explanation:
          "La mejor protección es la combinación de educación continua, verificación cuidadosa, autenticación de dos factores, y seguir procesos establecidos para acciones sensibles.",
      },
    ],
  },
  {
    id: "quiz-identificacion",
    moduleId: "phishing-correo",
    title: "Ejercicio: Identifica el Phishing",
    description: "Evalúa múltiples escenarios y determina cuáles son intentos de phishing",
    passingScore: 75,
    questions: [
      {
        id: "q1",
        type: "image-identification",
        question: "Escenario 1: Correo de Recursos Humanos",
        description:
          "De: rh@uabc.edu.mx\nAsunto: Actualización de Políticas Internas\n\nEstimados colaboradores,\n\nLes informamos que hemos actualizado las políticas de la universidad. Pueden consultarlas en el portal oficial.\n\nSaludos,\nDepartamento de RH",
        options: ["Phishing", "Legítimo"],
        correctAnswer: 1,
        explanation:
          "Este correo parece LEGÍTIMO: dominio oficial (@uabc.edu.mx), no solicita información personal, no tiene urgencia artificial, y no incluye enlaces sospechosos.",
      },
      {
        id: "q2",
        type: "image-identification",
        question: "Escenario 2: Premio de Lotería",
        description:
          "De: loteria.nacional@gmail.com\nAsunto: ¡FELICIDADES! Ganador del Premio Mayor\n\n¡Has ganado $5,000,000 MXN!\n\nPara reclamar tu premio, envía:\n- Copia de INE\n- CURP\n- Comprobante de domicilio\n- Depósito de $5,000 para gastos administrativos\n\nResponde en 48 horas o perderás el premio.",
        options: ["Phishing", "Legítimo"],
        correctAnswer: 0,
        explanation:
          "Este es claramente PHISHING. Señales: correo gratuito (gmail.com), premio no solicitado, solicita información personal sensible, requiere pago anticipado, y urgencia artificial.",
        redFlags: [
          "Dominio gratuito (gmail.com)",
          "Premio no solicitado",
          "Solicita documentos personales",
          'Requiere pago para "gastos"',
          "Urgencia (48 horas)",
        ],
      },
      {
        id: "q3",
        type: "image-identification",
        question: "Escenario 3: Notificación de Paquetería",
        description:
          "De: envios@fedex-mexico.net\nAsunto: Paquete Retenido #FDX892374\n\nSu paquete está retenido en aduana.\n\nPague la tarifa de liberación: $850 MXN\nEnlace de pago: https://fedex-pago.net/paquete892374\n\nSi no paga en 24 horas, el paquete será devuelto.",
        options: ["Phishing", "Legítimo"],
        correctAnswer: 0,
        explanation:
          "Esto es PHISHING. Señales: dominio sospechoso (fedex-mexico.net), enlace externo para pago, solicitud de pago urgente, y probablemente no tienes ningún paquete pendiente.",
        redFlags: [
          "Dominio no oficial (fedex-mexico.net)",
          "Enlace de pago sospechoso",
          "Urgencia artificial",
          "No tienes paquetes pendientes",
        ],
      },
      {
        id: "q4",
        type: "image-identification",
        question: "Escenario 4: Invitación a Evento Académico",
        description:
          "De: eventos@uabc.edu.mx\nAsunto: Invitación - Congreso Internacional 2025\n\nEstimado Dr. García,\n\nNos complace invitarle al Congreso Internacional de Educación que se realizará el 15 de marzo de 2025 en nuestras instalaciones.\n\nMás información en: https://congreso.uabc.edu.mx\n\nConfirme su asistencia respondiendo a este correo.\n\nSaludos cordiales,\nComité Organizador",
        options: ["Phishing", "Legítimo"],
        correctAnswer: 1,
        explanation:
          "Este correo parece LEGÍTIMO: dominio oficial, saludo personalizado, información específica del evento, enlace al dominio oficial, y una solicitud razonable de confirmación.",
      },
      {
        id: "q5",
        type: "image-identification",
        question: "Escenario 5: Soporte Técnico Microsoft",
        description:
          "De: soporte@microsoft-security.com\nAsunto: ALERTA DE SEGURIDAD - Virus Detectado\n\n¡ATENCIÓN!\n\nHemos detectado 5 virus en su computadora.\n\nDESCARGUE el antivirus ahora:\nhttp://microsoft-secure.download.ru/antivirus.exe\n\nSu sistema se bloqueará en 2 horas si no actúa.",
        options: ["Phishing", "Legítimo"],
        correctAnswer: 0,
        explanation:
          "Esto es PHISHING extremadamente peligroso. Señales: Microsoft no envía estos correos, dominio falso, archivo ejecutable sospechoso (.exe), URL con dominio .ru, y urgencia extrema.",
        redFlags: [
          "Microsoft NO envía alertas de virus por correo",
          "Dominio falso (microsoft-security.com)",
          "Archivo ejecutable sospechoso",
          "URL con dominio extranjero (.ru)",
          "Urgencia y amenazas",
          "Solicita descargar software",
        ],
      },
    ],
  },
]

export function getQuizById(id: string): Quiz | undefined {
  return quizzes.find((quiz) => quiz.id === id)
}

export function getQuizzesByModule(moduleId: string): Quiz[] {
  return quizzes.filter((quiz) => quiz.moduleId === moduleId)
}
