"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, CheckCircle2, XCircle, Mail, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { useProgressStore } from "@/lib/progress-store"

interface EmailCard {
  id: string
  from: string
  subject: string
  preview: string
  isPhishing: boolean
  explanation: string
  signals: string[]
}

const emails: EmailCard[] = [
  {
    id: "1",
    from: "rectoria@uabc.edu.mx",
    subject: "Actualización de políticas institucionales",
    preview: "Estimado personal, les informamos sobre las nuevas políticas de uso de recursos digitales...",
    isPhishing: false,
    explanation:
      "Este es un correo legítimo de la rectoría de UABC. El dominio es correcto, el tono es profesional y no solicita información sensible.",
    signals: ["Dominio oficial @uabc.edu.mx", "Tono formal y profesional", "Sin urgencia artificial"],
  },
  {
    id: "2",
    from: "notificaciones@uabc-seguridad.com",
    subject: "URGENTE: Verifica tu cuenta antes de 24 horas",
    preview: "Tu cuenta será suspendida si no verificas tu identidad. Haz clic aquí inmediatamente...",
    isPhishing: true,
    explanation:
      "Este es un intento de phishing. El dominio no es oficial (.com en lugar de .edu.mx), usa lenguaje de urgencia y amenaza con suspensión.",
    signals: ["Dominio falso: uabc-seguridad.com", "Lenguaje urgente y amenazante", "Solicita acción inmediata"],
  },
  {
    id: "3",
    from: "rh@uabc.edu.mx",
    subject: "Recordatorio: Curso de capacitación",
    preview: "Te recordamos que el curso de seguridad informática se llevará a cabo el próximo viernes...",
    isPhishing: false,
    explanation:
      "Correo legítimo del departamento de recursos humanos. Dominio oficial y contenido informativo sin solicitudes sospechosas.",
    signals: ["Dominio oficial", "Información institucional normal", "Sin enlaces sospechosos"],
  },
  {
    id: "4",
    from: "paypal@service-alert.net",
    subject: "Problema con tu pago",
    preview: "Detectamos actividad inusual en tu cuenta de PayPal. Confirma tu identidad aquí...",
    isPhishing: true,
    explanation:
      'Phishing clásico. PayPal nunca usa dominios como "service-alert.net" y no solicita confirmación por correo.',
    signals: [
      "Dominio sospechoso no oficial",
      "Amenaza de problema no existente",
      "Solicita confirmación de identidad",
    ],
  },
  {
    id: "5",
    from: "soporte.ti@uabcmx.com",
    subject: "Actualización requerida de tu correo institucional",
    preview: "Para mantener tu correo activo debes actualizar tus credenciales ingresando aquí...",
    isPhishing: true,
    explanation:
      "Intento de phishing sofisticado. El dominio parece cercano (uabcmx.com) pero no es oficial. Solicita credenciales.",
    signals: [
      "Dominio casi idéntico pero falso",
      "Solicita credenciales directamente",
      "Amenaza con pérdida de acceso",
    ],
  },
  {
    id: "6",
    from: "biblioteca@uabc.edu.mx",
    subject: "Renovación automática de préstamos",
    preview:
      "Sus préstamos bibliotecarios han sido renovados automáticamente. Puede consultar el estado en el portal...",
    isPhishing: false,
    explanation: "Correo oficial de la biblioteca. Dominio correcto, información rutinaria sin solicitudes de datos.",
    signals: ["Dominio oficial @uabc.edu.mx", "Información de servicio normal", "No solicita acción urgente"],
  },
]

export default function DragDropLabPage() {
  const [legitimate, setLegitimate] = useState<EmailCard[]>([])
  const [phishing, setPhishing] = useState<EmailCard[]>([])
  const [available, setAvailable] = useState<EmailCard[]>(emails)
  const [showResults, setShowResults] = useState(false)
  const [draggedEmail, setDraggedEmail] = useState<EmailCard | null>(null)
  const { saveLabResult } = useProgressStore()

  const handleDragStart = (email: EmailCard, source: "available" | "legitimate" | "phishing") => {
    setDraggedEmail(email)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (target: "legitimate" | "phishing") => {
    if (!draggedEmail) return

    // Remove from all arrays
    setAvailable((prev) => prev.filter((e) => e.id !== draggedEmail.id))
    setLegitimate((prev) => prev.filter((e) => e.id !== draggedEmail.id))
    setPhishing((prev) => prev.filter((e) => e.id !== draggedEmail.id))

    // Add to target
    if (target === "legitimate") {
      setLegitimate((prev) => [...prev, draggedEmail])
    } else {
      setPhishing((prev) => [...prev, draggedEmail])
    }

    setDraggedEmail(null)
  }

  const calculateScore = () => {
    let correct = 0
    let total = 0

    legitimate.forEach((email) => {
      total++
      if (!email.isPhishing) correct++
    })

    phishing.forEach((email) => {
      total++
      if (email.isPhishing) correct++
    })

    return total > 0 ? Math.round((correct / total) * 100) : 0
  }

  const handleSubmit = () => {
    const score = calculateScore()
    saveLabResult("drag-drop", score)
    setShowResults(true)
  }

  const handleReset = () => {
    setAvailable(emails)
    setLegitimate([])
    setPhishing([])
    setShowResults(false)
  }

  const score = calculateScore()
  const allClassified = legitimate.length + phishing.length === emails.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-blue-500/5 py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <Link href="/laboratorio">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver a Laboratorios
            </Button>
          </Link>

          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-2">Ejercicio de Clasificación</h1>
            <p className="text-muted-foreground">Arrastra cada correo a la categoría correcta: Legítimo o Phishing</p>
          </div>
        </div>

        {!showResults ? (
          <>
            {/* Correos disponibles */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5" />
                  Correos para Clasificar ({available.length})
                </CardTitle>
                <CardDescription>Arrastra cada correo a la bandeja correspondiente</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {available.map((email) => (
                    <div
                      key={email.id}
                      draggable
                      onDragStart={() => handleDragStart(email, "available")}
                      className="p-4 rounded-lg border bg-card cursor-move hover:border-uabc-green transition-all hover:shadow-md"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                      </div>
                      <div className="text-xs text-muted-foreground mb-1">De: {email.from}</div>
                      <div className="font-medium text-sm mb-2">{email.subject}</div>
                      <div className="text-xs text-muted-foreground line-clamp-2">{email.preview}</div>
                    </div>
                  ))}
                </div>
                {available.length === 0 && (
                  <p className="text-center text-muted-foreground py-8">Todos los correos han sido clasificados</p>
                )}
              </CardContent>
            </Card>

            {/* Zonas de drop */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Legítimos */}
              <div
                onDragOver={handleDragOver}
                onDrop={() => handleDrop("legitimate")}
                className="min-h-[300px] rounded-lg border-2 border-dashed border-green-500/50 bg-green-500/5 p-6 transition-colors hover:border-green-500 hover:bg-green-500/10"
              >
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <h3 className="font-semibold text-lg">Correos Legítimos</h3>
                  <Badge variant="outline" className="ml-auto">
                    {legitimate.length}
                  </Badge>
                </div>
                <div className="space-y-3">
                  {legitimate.map((email) => (
                    <div
                      key={email.id}
                      draggable
                      onDragStart={() => handleDragStart(email, "legitimate")}
                      className="p-3 rounded-lg border bg-card cursor-move"
                    >
                      <div className="text-xs text-muted-foreground mb-1">De: {email.from}</div>
                      <div className="font-medium text-sm">{email.subject}</div>
                    </div>
                  ))}
                  {legitimate.length === 0 && (
                    <p className="text-center text-muted-foreground py-8 text-sm">Arrastra correos legítimos aquí</p>
                  )}
                </div>
              </div>

              {/* Phishing */}
              <div
                onDragOver={handleDragOver}
                onDrop={() => handleDrop("phishing")}
                className="min-h-[300px] rounded-lg border-2 border-dashed border-red-500/50 bg-red-500/5 p-6 transition-colors hover:border-red-500 hover:bg-red-500/10"
              >
                <div className="flex items-center gap-2 mb-4">
                  <XCircle className="h-5 w-5 text-red-600" />
                  <h3 className="font-semibold text-lg">Correos de Phishing</h3>
                  <Badge variant="outline" className="ml-auto">
                    {phishing.length}
                  </Badge>
                </div>
                <div className="space-y-3">
                  {phishing.map((email) => (
                    <div
                      key={email.id}
                      draggable
                      onDragStart={() => handleDragStart(email, "phishing")}
                      className="p-3 rounded-lg border bg-card cursor-move"
                    >
                      <div className="text-xs text-muted-foreground mb-1">De: {email.from}</div>
                      <div className="font-medium text-sm">{email.subject}</div>
                    </div>
                  ))}
                  {phishing.length === 0 && (
                    <p className="text-center text-muted-foreground py-8 text-sm">Arrastra correos de phishing aquí</p>
                  )}
                </div>
              </div>
            </div>

            <div className="text-center">
              <Button
                onClick={handleSubmit}
                disabled={!allClassified}
                className="bg-uabc-green hover:bg-uabc-green/90 text-white"
                size="lg"
              >
                Evaluar Respuestas
              </Button>
              {!allClassified && (
                <p className="text-sm text-muted-foreground mt-2">Clasifica todos los correos antes de evaluar</p>
              )}
            </div>
          </>
        ) : (
          <>
            {/* Resultados */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-center">Resultados del Ejercicio</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6">
                  <div
                    className="text-6xl font-bold mb-2"
                    style={{ color: score >= 80 ? "#22c55e" : score >= 70 ? "#eab308" : "#ef4444" }}
                  >
                    {score}%
                  </div>
                  <p className="text-muted-foreground">
                    {score >= 80
                      ? "¡Excelente trabajo! Demuestras gran habilidad para identificar phishing."
                      : score >= 70
                        ? "Buen trabajo, pero hay área de mejora."
                        : "Necesitas practicar más. Revisa los módulos de aprendizaje."}
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold mb-3">Revisión Detallada:</h3>

                  {/* Correos legítimos clasificados */}
                  <div>
                    <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                      Clasificados como Legítimos:
                    </h4>
                    {legitimate.map((email) => (
                      <Alert
                        key={email.id}
                        className={`mb-2 ${!email.isPhishing ? "border-green-500/50 bg-green-500/10" : "border-red-500/50 bg-red-500/10"}`}
                      >
                        <div className="flex items-start gap-2">
                          {!email.isPhishing ? (
                            <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1">
                            <div className="font-medium text-sm mb-1">{email.subject}</div>
                            <div className="text-xs text-muted-foreground mb-2">De: {email.from}</div>
                            <AlertDescription className="text-xs">
                              <strong>{!email.isPhishing ? "Correcto: " : "Incorrecto: "}</strong>
                              {email.explanation}
                            </AlertDescription>
                            <div className="mt-2 flex flex-wrap gap-1">
                              {email.signals.map((signal, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {signal}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </Alert>
                    ))}
                  </div>

                  {/* Correos phishing clasificados */}
                  <div>
                    <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                      Clasificados como Phishing:
                    </h4>
                    {phishing.map((email) => (
                      <Alert
                        key={email.id}
                        className={`mb-2 ${email.isPhishing ? "border-green-500/50 bg-green-500/10" : "border-red-500/50 bg-red-500/10"}`}
                      >
                        <div className="flex items-start gap-2">
                          {email.isPhishing ? (
                            <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1">
                            <div className="font-medium text-sm mb-1">{email.subject}</div>
                            <div className="text-xs text-muted-foreground mb-2">De: {email.from}</div>
                            <AlertDescription className="text-xs">
                              <strong>{email.isPhishing ? "Correcto: " : "Incorrecto: "}</strong>
                              {email.explanation}
                            </AlertDescription>
                            <div className="mt-2 flex flex-wrap gap-1">
                              {email.signals.map((signal, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {signal}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </Alert>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 justify-center mt-6">
                  <Button onClick={handleReset} variant="outline">
                    Reintentar
                  </Button>
                  <Link href="/laboratorio">
                    <Button className="bg-uabc-green hover:bg-uabc-green/90 text-white">Volver a Laboratorios</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  )
}
