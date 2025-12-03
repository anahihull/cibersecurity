export interface Module {
  id: string
  title: string
  description: string
  icon: string
  duration: string
  level: "beginner" | "intermediate" | "advanced"
  content: {
    introduction: string
    keyPoints: string[]
    examples: {
      title: string
      description: string
      isPhishing: boolean
      redFlags: string[]
    }[]
    prevention: string[]
    interactiveElements?: {
      type: "hover" | "click" | "drag"
      instruction: string
      items: { text: string; isCorrect: boolean }[]
    }
  }
}

export const modules: Module[] = [
  {
    id: "que-es-phishing",
    title: "¿Qué es el Phishing?",
    description: "Introducción al phishing y sus principales características",
    icon: "info",
    duration: "10 min",
    level: "beginner",
    content: {
      introduction:
        "El phishing es una técnica de ingeniería social utilizada por ciberdelincuentes para engañar a las personas y obtener información confidencial como contraseñas, números de tarjetas de crédito, o datos personales. Los atacantes se hacen pasar por entidades legítimas para ganarse la confianza de sus víctimas.",
      keyPoints: [
        "El phishing se basa en la suplantación de identidad",
        "Busca robar credenciales, información financiera o datos personales",
        "Utiliza técnicas de manipulación psicológica (urgencia, miedo, curiosidad)",
        "Puede llegar por correo, SMS, llamadas telefónicas o redes sociales",
        "Es el tipo de ciberataque más común a nivel mundial",
      ],
      examples: [
        {
          title: "Correo de Banco Falso",
          description:
            'Un correo que parece ser de tu banco solicitando que "verifiques tu cuenta urgentemente" o perderás el acceso.',
          isPhishing: true,
          redFlags: [
            "Sensación de urgencia exagerada",
            "Solicitud de información personal por correo",
            "Enlaces sospechosos que no coinciden con el dominio oficial",
            "Errores ortográficos o gramaticales",
          ],
        },
        {
          title: "Correo Legítimo de UABC",
          description:
            "Un correo oficial de la universidad enviado desde @uabc.edu.mx con información sobre eventos académicos.",
          isPhishing: false,
          redFlags: [],
        },
      ],
      prevention: [
        "Verifica siempre el remitente del correo",
        "No hagas clic en enlaces sospechosos",
        "No proporciones información personal por correo o mensaje",
        "Contacta directamente a la organización si tienes dudas",
        "Mantén actualizado tu software de seguridad",
      ],
    },
  },
  {
    id: "phishing-correo",
    title: "Phishing por Correo Electrónico",
    description: "Identifica correos fraudulentos y protege tu cuenta",
    icon: "mail",
    duration: "15 min",
    level: "beginner",
    content: {
      introduction:
        "El phishing por correo electrónico es el método más utilizado por los atacantes. Aprenderás a identificar las señales de alerta en correos fraudulentos que intentan robar tus credenciales o infectar tu computadora con malware.",
      keyPoints: [
        "Verifica cuidadosamente la dirección del remitente",
        "Los enlaces pueden ocultar direcciones falsas",
        "Los archivos adjuntos pueden contener malware",
        "Las páginas de inicio de sesión falsas son muy comunes",
        "La suplantación de marcas conocidas es frecuente",
      ],
      examples: [
        {
          title: 'Correo de "Verificación de Cuenta UABC"',
          description:
            'De: soporte@uabc-verificacion.com - "Su cuenta será suspendida si no verifica sus datos en 24 horas"',
          isPhishing: true,
          redFlags: [
            "Dominio sospechoso (uabc-verificacion.com en lugar de uabc.edu.mx)",
            "Urgencia artificial para forzar una acción rápida",
            'Solicita hacer clic en un enlace para "verificar"',
            "Amenaza de suspensión de cuenta",
            "Saludo genérico sin personalización",
          ],
        },
        {
          title: 'Correo de "Premio Ganado"',
          description:
            'De: notificaciones@sorteo-uabc.net - "¡Felicidades! Has ganado un iPad. Haz clic aquí para reclamar tu premio"',
          isPhishing: true,
          redFlags: [
            "Dominio no oficial de UABC",
            "Promesa de premio sin haber participado",
            "Requiere acción inmediata",
            'Enlace sospechoso para "reclamar"',
          ],
        },
        {
          title: "Factura Adjunta Falsa",
          description:
            'De: facturacion@empresa-legit.com - "Adjuntamos su factura del mes. Por favor revise el archivo adjunto"',
          isPhishing: true,
          redFlags: [
            "Archivo adjunto inesperado (.exe, .zip, .scr)",
            "No has solicitado ninguna factura",
            "El remitente no es conocido",
            "Nombre de archivo genérico (factura.zip)",
          ],
        },
      ],
      prevention: [
        "Pasa el cursor sobre los enlaces sin hacer clic para ver la URL real",
        "Verifica que el dominio del remitente sea oficial (@uabc.edu.mx)",
        "No abras archivos adjuntos inesperados",
        "Busca errores ortográficos y gramaticales",
        "Desconfía de mensajes que generen urgencia o miedo",
        "Contacta directamente a la organización por canales oficiales",
      ],
    },
  },
  {
    id: "smishing",
    title: "Phishing por SMS/WhatsApp (Smishing)",
    description: "Reconoce mensajes de texto fraudulentos",
    icon: "smartphone",
    duration: "12 min",
    level: "beginner",
    content: {
      introduction:
        "El smishing es phishing a través de mensajes SMS o aplicaciones de mensajería como WhatsApp. Los atacantes envían mensajes con enlaces maliciosos o solicitudes de información personal, aprovechando la confianza que tenemos en las comunicaciones móviles.",
      keyPoints: [
        "Los enlaces en SMS pueden ser muy cortos y difíciles de verificar",
        "Mensajes que simulan ser de bancos, empresas de paquetería o instituciones",
        "Solicitudes de códigos de verificación de dos factores",
        "WhatsApp es usado para suplantación de identidad",
        "Números desconocidos que simulan ser contactos oficiales",
      ],
      examples: [
        {
          title: 'SMS de "Banco"',
          description:
            "ALERTA: Su tarjeta ha sido bloqueada por seguridad. Ingrese a http://bit.ly/xyz123 para reactivarla urgentemente.",
          isPhishing: true,
          redFlags: [
            "Urgencia exagerada",
            "Enlace acortado sospechoso",
            "Los bancos NO solicitan datos por SMS",
            "Amenaza de bloqueo de servicios",
          ],
        },
        {
          title: 'WhatsApp de "Paquetería"',
          description:
            "Hola, somos de FedEx. Tu paquete está retenido. Paga $150 MXN en: wa.me/paquetes-fedex para liberarlo.",
          isPhishing: true,
          redFlags: [
            "Número desconocido",
            "Solicitud de pago por WhatsApp",
            "Enlace sospechoso (wa.me no oficial)",
            "No tienes paquetes pendientes",
          ],
        },
        {
          title: 'SMS de "Código de Verificación"',
          description:
            "Tu código de verificación para UABC es: 837492. Si no solicitaste este código, ignora este mensaje.",
          isPhishing: false,
          redFlags: [],
        },
      ],
      prevention: [
        "No hagas clic en enlaces de SMS de números desconocidos",
        "Verifica directamente con la institución por canales oficiales",
        "Nunca compartas códigos de verificación con nadie",
        "Desconfía de mensajes urgentes o amenazantes",
        "Instala aplicaciones solo desde tiendas oficiales",
      ],
    },
  },
  {
    id: "vishing",
    title: "Llamadas Telefónicas Falsas (Vishing)",
    description: "Identifica fraudes por llamadas telefónicas",
    icon: "phone",
    duration: "10 min",
    level: "intermediate",
    content: {
      introduction:
        "El vishing (voice phishing) utiliza llamadas telefónicas para engañar a las víctimas. Los atacantes se hacen pasar por representantes de bancos, soporte técnico, instituciones gubernamentales o incluso de la propia universidad para obtener información confidencial.",
      keyPoints: [
        "Los atacantes pueden falsificar el número de teléfono (spoofing)",
        "Usan técnicas de ingeniería social y manipulación emocional",
        'Solicitan información confidencial "para verificar tu identidad"',
        "Crean sensación de urgencia para evitar que pienses con claridad",
        "Pueden tener información básica sobre ti para parecer legítimos",
      ],
      examples: [
        {
          title: 'Llamada de "Soporte Técnico"',
          description:
            "Una llamada que dice ser de Microsoft o Apple indicando que tu computadora tiene virus y necesitan acceso remoto para solucionarlo.",
          isPhishing: true,
          redFlags: [
            "Empresas legítimas NO llaman para ofrecer soporte no solicitado",
            "Solicitan acceso remoto a tu computadora",
            "Presionan para actuar inmediatamente",
            "Piden información de tarjetas de crédito",
          ],
        },
        {
          title: 'Llamada de "Banco"',
          description:
            'Alguien dice ser del banco y solicita tu número de tarjeta completo, NIP o contraseña "por seguridad".',
          isPhishing: true,
          redFlags: [
            "Los bancos NUNCA piden NIP o contraseñas por teléfono",
            "Solicitan datos completos de tarjeta",
            "Presión y urgencia",
            "Pueden conocer información básica sobre ti",
          ],
        },
        {
          title: "Llamada Administrativa UABC",
          description:
            "Llamada de un número conocido de UABC para confirmar horarios de clase o eventos, sin solicitar contraseñas.",
          isPhishing: false,
          redFlags: [],
        },
      ],
      prevention: [
        "Nunca proporciones información confidencial por teléfono",
        "Cuelga y llama directamente al número oficial de la institución",
        "No confíes en el identificador de llamadas (puede ser falso)",
        "Toma tu tiempo, no te dejes presionar",
        "Verifica la identidad del llamante antes de compartir información",
      ],
    },
  },
  {
    id: "redes-sociales",
    title: "Suplantación en Redes Sociales",
    description: "Protégete de fraudes en plataformas sociales",
    icon: "users",
    duration: "12 min",
    level: "intermediate",
    content: {
      introduction:
        "Las redes sociales son un campo fértil para el phishing. Los atacantes crean perfiles falsos, páginas fraudulentas o comprometen cuentas reales para engañar a los usuarios y robar información o distribuir malware.",
      keyPoints: [
        "Perfiles falsos que suplantan a personas conocidas",
        "Páginas clonadas de marcas o instituciones",
        "Mensajes directos con enlaces maliciosos",
        "Concursos y sorteos falsos",
        "Aplicaciones fraudulentas que solicitan permisos excesivos",
      ],
      examples: [
        {
          title: "Perfil Falso de Amigo",
          description:
            'Recibes una solicitud de amistad de alguien que ya está en tus contactos, o un mensaje de "Ayúdame, perdí mi teléfono y necesito dinero urgente".',
          isPhishing: true,
          redFlags: [
            "Solicitud duplicada de alguien ya en tus contactos",
            "Solicitud urgente de dinero",
            "Comportamiento inusual del contacto",
            "Perfil recién creado con poca información",
          ],
        },
        {
          title: "Sorteo Falso",
          description:
            '"¡UABC está regalando 100 iPads! Haz clic aquí, comparte y etiqueta a 20 amigos para participar"',
          isPhishing: true,
          redFlags: [
            "UABC no ha anunciado ningún sorteo oficial",
            "Requiere compartir y etiquetar masivamente",
            "Enlace externo sospechoso",
            "Promesas demasiado buenas para ser verdad",
          ],
        },
        {
          title: 'Mensaje de "Estás en un Video"',
          description:
            'Mensaje directo: "OMG! Estás en este video" con un enlace a un sitio que solicita tus credenciales de Facebook.',
          isPhishing: true,
          redFlags: [
            "Enlace sospechoso fuera de la plataforma",
            "Solicita credenciales de inicio de sesión",
            "Crea curiosidad o vergüenza para que hagas clic",
            "El dominio no es oficial de Facebook",
          ],
        },
      ],
      prevention: [
        "Verifica las cuentas oficiales (busca la insignia de verificación)",
        "No hagas clic en enlaces sospechosos en mensajes directos",
        "Revisa los permisos que solicitan las aplicaciones",
        "Desconfía de sorteos y ofertas demasiado buenas",
        "Confirma con tus contactos por otro medio si algo parece extraño",
        "Ajusta la configuración de privacidad de tus cuentas",
      ],
    },
  },
  {
    id: "bec",
    title: "Business Email Compromise (BEC)",
    description: "Ataques dirigidos a organizaciones y empresas",
    icon: "briefcase",
    duration: "15 min",
    level: "advanced",
    content: {
      introduction:
        "El Business Email Compromise (BEC) es un ataque sofisticado dirigido a empleados de organizaciones. Los atacantes estudian la estructura organizacional y suplantan a ejecutivos, proveedores o compañeros para solicitar transferencias de dinero o información confidencial.",
      keyPoints: [
        "Ataques altamente dirigidos y personalizados",
        "Suplantan a ejecutivos, directores o compañeros de trabajo",
        "Solicitan transferencias bancarias o información confidencial",
        "Utilizan información pública (LinkedIn, sitio web) para investigar",
        "Pueden comprometer cuentas reales de correo",
      ],
      examples: [
        {
          title: 'Correo del "Rector"',
          description:
            'De: rector@uabc-mx.com - "Estimado equipo, necesito que procesen esta transferencia urgente a este proveedor nuevo. Es confidencial."',
          isPhishing: true,
          redFlags: [
            "Dominio similar pero incorrecto (uabc-mx.com vs uabc.edu.mx)",
            "Solicitud urgente fuera del proceso normal",
            'Marca como "confidencial" para evitar verificación',
            "Solicita dinero o información sensible",
          ],
        },
        {
          title: "Cambio de Datos Bancarios",
          description:
            'De: proveedor@empresa.com - "Hemos actualizado nuestros datos bancarios. Por favor realice futuros pagos a esta nueva cuenta."',
          isPhishing: true,
          redFlags: [
            "Cambio inesperado de información bancaria",
            "No sigue el proceso establecido de la empresa",
            "Puede venir de una cuenta comprometida real",
            "Solicita actualizar información sin llamada de confirmación",
          ],
        },
        {
          title: "Solicitud de Nómina",
          description:
            'De: director.rh@uabc.edu.mx - "Necesito el listado actualizado de nómina con números de cuenta para una auditoría. Envíame el archivo Excel."',
          isPhishing: true,
          redFlags: [
            "Solicitud inusual de información confidencial",
            "Por correo en lugar de sistema oficial",
            'Urgencia o justificación de "auditoría"',
            "Puede ser cuenta comprometida",
          ],
        },
      ],
      prevention: [
        "Verifica SIEMPRE por otro canal (teléfono, presencial)",
        "Sigue los procesos establecidos para transferencias y cambios",
        "Desconfía de solicitudes urgentes o confidenciales inusuales",
        "Verifica cuidadosamente el dominio del correo",
        "Reporta solicitudes sospechosas al departamento de seguridad",
        "Capacita a todo el equipo sobre estos ataques",
      ],
    },
  },
  {
    id: "paginas-falsas",
    title: "Páginas Falsas de Inicio de Sesión",
    description: "Identifica sitios web clonados que roban credenciales",
    icon: "lock",
    duration: "15 min",
    level: "intermediate",
    content: {
      introduction:
        "Los atacantes crean copias exactas de páginas de inicio de sesión legítimas para robar tus credenciales. Estas páginas falsas pueden ser casi idénticas a las reales, pero hay señales que te ayudarán a identificarlas.",
      keyPoints: [
        "Verificar siempre la URL completa del sitio",
        "Buscar el candado de seguridad HTTPS",
        "Las páginas falsas tienen dominios similares pero incorrectos",
        "Errores sutiles en diseño o funcionamiento",
        "Solicitan información adicional inusual",
      ],
      examples: [
        {
          title: "Página Falsa de UABC",
          description:
            "URL: https://iniciosesion-uabc.com/login - Página idéntica al portal UABC pero en dominio incorrecto.",
          isPhishing: true,
          redFlags: [
            "Dominio incorrecto (no es uabc.edu.mx)",
            "Puede tener errores sutiles en el diseño",
            "URL recibida por correo o mensaje",
            "Puede redirigir al sitio real después de robar credenciales",
          ],
        },
        {
          title: "Página Falsa de Correo Office 365",
          description: "URL: https://office365-login-secure.com - Solicita credenciales del correo institucional.",
          isPhishing: true,
          redFlags: [
            "Dominio no oficial de Microsoft",
            "Puede tener certificado HTTPS pero dominio falso",
            "Solicita información adicional (teléfono, fecha de nacimiento)",
            "Diseño casi idéntico al real",
          ],
        },
        {
          title: "Portal Oficial UABC",
          description: "URL: https://portalalumnos.uabc.edu.mx - Portal legítimo con dominio oficial.",
          isPhishing: false,
          redFlags: [],
        },
      ],
      prevention: [
        "Escribe la URL directamente en el navegador en lugar de hacer clic en enlaces",
        "Verifica que la URL sea exactamente la correcta",
        "Busca el candado de seguridad y revisa el certificado",
        "Guarda los sitios importantes en marcadores",
        "Activa autenticación de dos factores",
        "Si algo parece extraño, no ingreses tus credenciales",
      ],
    },
  },
  {
    id: "malware",
    title: "Malware Distribuido por Phishing",
    description: "Protégete de software malicioso",
    icon: "bug",
    duration: "15 min",
    level: "advanced",
    content: {
      introduction:
        "El phishing no solo busca robar credenciales, también se utiliza para distribuir malware como keyloggers, troyanos, ransomware y RATs (Remote Access Trojans). Estos programas maliciosos pueden tomar control de tu equipo, robar información o cifrar tus archivos.",
      keyPoints: [
        "Archivos adjuntos maliciosos en correos (.exe, .zip, .scr, .js)",
        "Documentos Office con macros maliciosas",
        "Enlaces que descargan malware automáticamente",
        "Keyloggers que registran todo lo que escribes",
        "Ransomware que cifra tus archivos y exige rescate",
      ],
      examples: [
        {
          title: "Factura con Malware",
          description: 'Correo con archivo adjunto "factura_abril.exe" o "recibo.zip" que contiene malware.',
          isPhishing: true,
          redFlags: [
            "Extensión ejecutable (.exe, .scr, .bat)",
            "Archivo comprimido sospechoso (.zip, .rar)",
            "Doble extensión (factura.pdf.exe)",
            "Nombre genérico y remitente desconocido",
          ],
        },
        {
          title: "Documento Office con Macros",
          description:
            'Archivo de Word que al abrirlo solicita "Habilitar contenido" o "Habilitar macros" para ejecutar código malicioso.',
          isPhishing: true,
          redFlags: [
            "Solicita habilitar macros inmediatamente",
            "Mensaje confuso o en inglés",
            "Contenido sospechoso o sin sentido",
            "Remitente inesperado",
          ],
        },
        {
          title: "Descarga Automática",
          description: "Enlace que al hacer clic descarga automáticamente un archivo sin confirmación.",
          isPhishing: true,
          redFlags: [
            "Descarga automática sin tu consentimiento",
            "Archivo con nombre extraño (download.exe, update.scr)",
            "Sitio web sospechoso o desconocido",
          ],
        },
      ],
      prevention: [
        "No abras archivos adjuntos de remitentes desconocidos",
        "Desactiva las macros de Office por defecto",
        "Mantén actualizado tu antivirus y sistema operativo",
        "Usa software de protección en tiempo real",
        "Analiza archivos sospechosos con antivirus antes de abrirlos",
        "Mantén copias de seguridad de tus archivos importantes",
        "Desconfía de archivos ejecutables (.exe, .scr, .bat)",
      ],
    },
  },
  {
    id: "tecnicas-avanzadas",
    title: "Técnicas Avanzadas de Phishing",
    description: "Spear phishing, clone phishing y ataques sofisticados",
    icon: "target",
    duration: "18 min",
    level: "advanced",
    content: {
      introduction:
        "Los ataques avanzados de phishing son altamente personalizados y difíciles de detectar. Incluyen spear phishing (dirigido a individuos específicos), clone phishing (copia de correos legítimos) y whaling (dirigido a ejecutivos de alto nivel).",
      keyPoints: [
        "Spear Phishing: ataques dirigidos con información personalizada",
        "Clone Phishing: copia de correos legítimos con enlaces modificados",
        "Whaling: ataques dirigidos a ejecutivos de alto nivel",
        "Utilizan investigación profunda sobre la víctima",
        "Muy difíciles de detectar sin entrenamiento",
      ],
      examples: [
        {
          title: "Spear Phishing Dirigido",
          description:
            'Correo personalizado: "Dr. [Tu Nombre], vi su publicación sobre [tema específico] en [revista]. Me gustaría colaborar. Adjunto mi propuesta." - Con archivo malicioso.',
          isPhishing: true,
          redFlags: [
            "Información real sobre ti pero remitente sospechoso",
            "Archivo adjunto inesperado",
            "Investigación previa sobre tu trabajo",
            "Crea falsa sensación de confianza",
          ],
        },
        {
          title: "Clone Phishing",
          description:
            "Reenvío de un correo legítimo que recibiste anteriormente pero con el enlace modificado para ir a un sitio falso.",
          isPhishing: true,
          redFlags: [
            "Correo casi idéntico a uno anterior",
            "Enlace modificado sutilmente",
            "Remitente similar pero no exacto",
            "Fecha/hora sospechosa del reenvío",
          ],
        },
        {
          title: "Whaling a Rector/Director",
          description:
            'Correo de abogado falso: "Estimado Rector, adjunto documentos legales urgentes que requieren su firma inmediata para evitar demanda."',
          isPhishing: true,
          redFlags: [
            "Presión extrema y consecuencias legales",
            "Dirigido específicamente al cargo",
            "Solicita acción inmediata",
            "Puede incluir información real de la universidad",
          ],
        },
      ],
      prevention: [
        "Mantén discreción sobre tu información personal online",
        "Verifica SIEMPRE remitentes, incluso si parecen conocidos",
        "Confirma solicitudes inusuales por otro canal",
        "Revisa metadatos de documentos sospechosos",
        "Implementa políticas de verificación en dos pasos para acciones críticas",
        "Reporta inmediatamente intentos de phishing dirigido",
        "Mantente actualizado sobre nuevas técnicas de ataque",
      ],
    },
  },
]

export function getModuleById(id: string): Module | undefined {
  return modules.find((module) => module.id === id)
}

export function getModulesByLevel(level: "beginner" | "intermediate" | "advanced"): Module[] {
  return modules.filter((module) => module.level === level)
}
