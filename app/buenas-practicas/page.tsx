import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  ShieldCheck,
  AlertTriangle,
  Lock,
  Eye,
  Mail,
  Link2,
  FileWarning,
  UserCheck,
  CheckCircle2,
  XCircle,
  Phone,
} from "lucide-react"
import Link from "next/link"

export default function BuenasPracticasPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-uabc-green/5">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center rounded-full bg-uabc-green/10 p-3 mb-4">
            <ShieldCheck className="h-8 w-8 text-uabc-green" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-uabc-green to-uabc-gold bg-clip-text text-transparent">
            Buenas Prácticas de Seguridad
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Protege tu información y la de la UABC siguiendo estas recomendaciones esenciales
          </p>
        </div>

        {/* Alerta importante */}
        <Alert className="mb-8 border-amber-500/50 bg-amber-500/10">
          <AlertTriangle className="h-4 w-4 text-amber-600" />
          <AlertTitle className="text-amber-600">Importante</AlertTitle>
          <AlertDescription className="text-amber-600/90">
            Si crees que has sido víctima de phishing, <strong>actúa inmediatamente</strong>. Cambia tus contraseñas,
            reporta el incidente y contacta al área de TI de la UABC.
          </AlertDescription>
        </Alert>

        {/* Cómo reportar phishing */}
        <Card className="mb-8 border-2 border-uabc-green">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-uabc-green" />
              Cómo Reportar Phishing en la UABC
            </CardTitle>
            <CardDescription>Pasos inmediatos al detectar un intento de phishing</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-uabc-green text-white font-bold shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-semibold mb-1">No interactúes con el mensaje</h3>
                  <p className="text-sm text-muted-foreground">
                    No hagas clic en enlaces, no descargues archivos adjuntos y no respondas al mensaje.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-uabc-green text-white font-bold shrink-0">
                  2
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Toma una captura de pantalla</h3>
                  <p className="text-sm text-muted-foreground">
                    Guarda evidencia del mensaje sospechoso antes de eliminarlo.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-uabc-green text-white font-bold shrink-0">
                  3
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Reporta al área de TI</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Envía un correo a seguridad@uabc.edu.mx con la captura de pantalla y descripción del incidente.
                  </p>
                  <div className="bg-muted/50 p-3 rounded-lg border">
                    <p className="text-sm font-mono">seguridad@uabc.edu.mx</p>
                    <p className="text-sm font-mono">Tel: (686) 123-4567 ext. 1234</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-uabc-green text-white font-bold shrink-0">
                  4
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Marca como spam/phishing</h3>
                  <p className="text-sm text-muted-foreground">
                    Usa las opciones de tu cliente de correo para marcar el mensaje como phishing y ayudar a proteger a
                    otros.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Qué hacer si caíste en phishing */}
        <Card className="mb-8 border-2 border-red-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              ¿Caíste en un Ataque de Phishing?
            </CardTitle>
            <CardDescription>Actúa rápidamente para minimizar el daño</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Alert className="bg-red-500/10 border-red-500/50">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <AlertTitle className="text-red-600">Acción Inmediata Requerida</AlertTitle>
                <AlertDescription className="text-red-600/90">
                  El tiempo es crítico. Sigue estos pasos en orden tan pronto como sea posible.
                </AlertDescription>
              </Alert>

              <div className="space-y-3">
                <div className="p-4 rounded-lg border bg-card">
                  <div className="flex items-start gap-3">
                    <Lock className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold mb-1">1. Cambia tus contraseñas inmediatamente</h3>
                      <p className="text-sm text-muted-foreground">
                        Cambia la contraseña de la cuenta comprometida desde un dispositivo seguro. Si usas la misma
                        contraseña en otros sitios, cámbiala también.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg border bg-card">
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-orange-600 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold mb-1">2. Contacta al departamento de TI</h3>
                      <p className="text-sm text-muted-foreground">
                        Llama inmediatamente a TI: (686) 123-4567. Explica qué información proporcionaste y qué acciones
                        tomaste.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg border bg-card">
                  <div className="flex items-start gap-3">
                    <FileWarning className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold mb-1">3. Escanea tu dispositivo</h3>
                      <p className="text-sm text-muted-foreground">
                        Ejecuta un análisis completo con antivirus actualizado. Si descargaste archivos, elimínalos
                        inmediatamente.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg border bg-card">
                  <div className="flex items-start gap-3">
                    <Eye className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold mb-1">4. Monitorea tus cuentas</h3>
                      <p className="text-sm text-muted-foreground">
                        Revisa actividad sospechosa en tus cuentas bancarias, correos y sistemas de la UABC. Reporta
                        cualquier actividad no autorizada.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg border bg-card">
                  <div className="flex items-start gap-3">
                    <UserCheck className="h-5 w-5 text-uabc-green shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold mb-1">5. Activa autenticación de dos factores (2FA)</h3>
                      <p className="text-sm text-muted-foreground">
                        Protege todas tus cuentas con 2FA para agregar una capa adicional de seguridad.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recomendaciones generales */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Verificación del remitente */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-uabc-green" />
                Verificación del Remitente
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                <p className="text-sm">Verifica la dirección de correo completa, no solo el nombre</p>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                <p className="text-sm">Los correos oficiales de UABC siempre terminan en @uabc.edu.mx</p>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                <p className="text-sm">Desconfía de dominios similares (uabc-mx.com, uabc.edu.co, etc.)</p>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                <p className="text-sm">Nunca confíes solo en el nombre mostrado</p>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                <p className="text-sm">Si dudas, contacta al remitente por otro medio</p>
              </div>
            </CardContent>
          </Card>

          {/* Contraseñas seguras */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-uabc-green" />
                Contraseñas Seguras
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                <p className="text-sm">
                  Usa al menos 12 caracteres con mezcla de mayúsculas, minúsculas, números y símbolos
                </p>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                <p className="text-sm">Usa contraseñas únicas para cada cuenta</p>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                <p className="text-sm">Considera usar un gestor de contraseñas</p>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                <p className="text-sm">Nunca uses información personal (nombres, fechas, etc.)</p>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                <p className="text-sm">Cambia contraseñas cada 3-6 meses</p>
              </div>
            </CardContent>
          </Card>

          {/* Autenticación de dos factores */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-uabc-green" />
                Autenticación de Dos Factores (2FA)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                <p className="text-sm">Activa 2FA en todas las cuentas que lo permitan</p>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                <p className="text-sm">Prefiere aplicaciones de autenticación sobre SMS</p>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                <p className="text-sm">Guarda códigos de respaldo en lugar seguro</p>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                <p className="text-sm">Nunca compartas códigos 2FA con nadie</p>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                <p className="text-sm">No uses el mismo método 2FA para todas las cuentas críticas</p>
              </div>
            </CardContent>
          </Card>

          {/* Enlaces sospechosos */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Link2 className="h-5 w-5 text-uabc-green" />
                Enlaces Sospechosos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                <p className="text-sm">Pasa el cursor sobre enlaces para ver la URL real</p>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                <p className="text-sm">Verifica que el sitio use HTTPS (candado en el navegador)</p>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                <p className="text-sm">Escribe URLs conocidas directamente en el navegador</p>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                <p className="text-sm">Nunca hagas clic en enlaces de correos no solicitados</p>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                <p className="text-sm">Cuidado con acortadores de URL (bit.ly, tinyurl, etc.)</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Identificación de sitios seguros */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-uabc-green" />
              Cómo Identificar Sitios Web Seguros
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-green-600 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" />
                  Señales de Sitio Seguro
                </h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span>Candado en la barra de direcciones (HTTPS)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span>URL coincide exactamente con el sitio oficial</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span>Diseño profesional y consistente</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span>Información de contacto y políticas de privacidad</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span>Certificado SSL válido (haz clic en el candado para verificar)</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-red-600 mb-3 flex items-center gap-2">
                  <XCircle className="h-4 w-4" />
                  Señales de Sitio Sospechoso
                </h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">✗</span>
                    <span>Sin HTTPS o advertencia de certificado</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">✗</span>
                    <span>URL con errores ortográficos o caracteres extraños</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">✗</span>
                    <span>Diseño descuidado o copiado mal</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">✗</span>
                    <span>Presión para actuar rápido o amenazas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">✗</span>
                    <span>Solicita información sensible inesperadamente</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="text-center">
          <Card className="border-2 border-uabc-green bg-gradient-to-br from-uabc-green/5 to-transparent">
            <CardHeader>
              <CardTitle>¿Listo para Poner en Práctica lo Aprendido?</CardTitle>
              <CardDescription>Realiza los laboratorios interactivos y evalúa tus conocimientos</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/laboratorio">
                <Button className="bg-uabc-green hover:bg-uabc-green/90 text-white">Ir a Laboratorios</Button>
              </Link>
              <Link href="/evaluaciones">
                <Button variant="outline">Ver Evaluaciones</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
