"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Clock, Trophy, CheckCircle2, XCircle, Zap } from "lucide-react"
import Link from "next/link"
import { useProgressStore } from "@/lib/progress-store"

interface Challenge {
  id: string
  type: "email" | "url" | "sms"
  content: string
  sender?: string
  isPhishing: boolean
  explanation: string
}

const challenges: Challenge[] = [
  {
    id: "1",
    type: "email",
    content: "URGENTE: Su cuenta será suspendida en 24 horas. Verifique ahora.",
    sender: "seguridad@uabc-verify.com",
    isPhishing: true,
    explanation: "Dominio falso y lenguaje de urgencia son señales claras de phishing.",
  },
  {
    id: "2",
    type: "url",
    content: "https://portal.uabc.edu.mx/login",
    isPhishing: false,
    explanation: "URL oficial de UABC con dominio correcto .edu.mx",
  },
  {
    id: "3",
    type: "email",
    content: "Estimado profesor, le invitamos al congreso del 15 de marzo. Registro en congreso.uabc.edu.mx",
    sender: "eventos@uabc.edu.mx",
    isPhishing: false,
    explanation: "Correo legítimo con dominio oficial y contenido profesional.",
  },
  {
    id: "4",
    type: "sms",
    content: "BANCO: Tu tarjeta fue bloqueada. Ingresa a http://banco-secure.net para desbloquear",
    isPhishing: true,
    explanation: "Los bancos NUNCA envían enlaces por SMS para desbloquear tarjetas.",
  },
  {
    id: "5",
    type: "url",
    content: "http://uabc-login.com/portal",
    isPhishing: true,
    explanation: "Dominio falso. El oficial es uabc.edu.mx, no uabc-login.com",
  },
  {
    id: "6",
    type: "email",
    content: "¡Ganaste $100,000! Envía tu INE y $500 para gastos administrativos.",
    sender: "premios@sorteo-nacional.win",
    isPhishing: true,
    explanation: "Premio no solicitado que pide documentos y dinero. Clásico phishing.",
  },
  {
    id: "7",
    type: "email",
    content: "Recordatorio: Reunión del departamento mañana a las 10:00 AM en sala de juntas.",
    sender: "director@uabc.edu.mx",
    isPhishing: false,
    explanation: "Comunicación normal de trabajo con dominio oficial.",
  },
  {
    id: "8",
    type: "sms",
    content: "Recordatorio UABC: Su pago de colegiatura vence el 30 de marzo. Consulte portal.uabc.edu.mx",
    isPhishing: false,
    explanation: "Mensaje legítimo que dirige al portal oficial sin solicitar datos sensibles.",
  },
  {
    id: "9",
    type: "url",
    content: "https://iniciosesion-uabc.com",
    isPhishing: true,
    explanation: "Dominio clonado para robar credenciales. El oficial es uabc.edu.mx",
  },
  {
    id: "10",
    type: "email",
    content: "ALERTA: Detectamos 5 virus en su PC. Descargue nuestro antivirus: http://scan-virus.download.ru/fix.exe",
    sender: "security@microsoft-alert.com",
    isPhishing: true,
    explanation: "Dominio falso, archivo .exe malicioso y táctica de miedo. Phishing avanzado.",
  },
  {
    id: "11",
    type: "email",
    content: "Biblioteca: Su préstamo del libro 'Cálculo II' vence en 3 días. Renueve en biblioteca.uabc.edu.mx",
    sender: "biblioteca@uabc.edu.mx",
    isPhishing: false,
    explanation: "Correo legítimo de servicio con dominio oficial.",
  },
  {
    id: "12",
    type: "sms",
    content: "FEDEX: Paquete retenido. Pague $750 en wa.me/fedex-mx para liberar",
    isPhishing: true,
    explanation: "FedEx no solicita pagos por WhatsApp. URL sospechosa.",
  },
]

export default function TimeChallengeLabPage() {
  const [gameState, setGameState] = useState<"idle" | "playing" | "finished">("idle")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(60)
  const [answers, setAnswers] = useState<{ challenge: Challenge; userAnswer: boolean; correct: boolean }[]>([])
  const { saveLabResult } = useProgressStore()

  useEffect(() => {
    if (gameState === "playing" && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && gameState === "playing") {
      finishGame()
    }
  }, [timeLeft, gameState])

  const startGame = () => {
    setGameState("playing")
    setCurrentIndex(0)
    setScore(0)
    setTimeLeft(60)
    setAnswers([])
  }

  const handleAnswer = (userSaysPhishing: boolean) => {
    const current = challenges[currentIndex]
    const correct = current.isPhishing === userSaysPhishing

    const newScore = correct ? score + 1 : score
    setScore(newScore)

    setAnswers([...answers, { challenge: current, userAnswer: userSaysPhishing, correct }])

    if (currentIndex + 1 < challenges.length) {
      setCurrentIndex(currentIndex + 1)
    } else {
      const finalScore = Math.round((newScore / challenges.length) * 100)
      saveLabResult("time-challenge", finalScore)
      setGameState("finished")
    }
  }

  const finishGame = () => {
    const finalScore = Math.round((score / challenges.length) * 100)
    saveLabResult("time-challenge", finalScore)
    setGameState("finished")
  }

  const currentChallenge = challenges[currentIndex]
  const progress = ((currentIndex + 1) / challenges.length) * 100
  const finalScorePercent = Math.round((score / challenges.length) * 100)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-purple-500/5 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <Link href="/laboratorio">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver a Laboratorios
            </Button>
          </Link>

          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Zap className="h-10 w-10 text-yellow-500" />
              <h1 className="text-4xl font-bold">¡No Caigas en el Anzuelo!</h1>
            </div>
            <p className="text-muted-foreground">Identifica phishing rápidamente antes de que se acabe el tiempo</p>
          </div>
        </div>

        {gameState === "idle" && (
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-center text-2xl">Desafío Contrarreloj</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center gap-2 text-5xl font-bold text-yellow-500">
                  <Clock className="h-12 w-12" />
                  60s
                </div>
                <p className="text-lg">Tienes 60 segundos para clasificar la mayor cantidad de mensajes posible</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-muted/50">
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-yellow-500" />
                    Objetivo
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Clasifica correctamente el mayor número de mensajes como legítimos o phishing
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <Zap className="h-5 w-5 text-yellow-500" />
                    Reglas
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Debes responder rápidamente. Cada respuesta correcta suma un punto.
                  </p>
                </div>
              </div>

              <Alert>
                <Clock className="h-4 w-4" />
                <AlertDescription>
                  <strong>Consejo:</strong> Confía en tu instinto y busca señales de alerta como dominios sospechosos,
                  urgencia artificial y solicitudes de información sensible.
                </AlertDescription>
              </Alert>

              <div className="text-center">
                <Button onClick={startGame} size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black">
                  <Zap className="mr-2 h-5 w-5" />
                  Comenzar Desafío
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {gameState === "playing" && currentChallenge && (
          <div className="space-y-6">
            {/* Timer y progreso */}
            <Card className="border-2">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className={`h-6 w-6 ${timeLeft <= 10 ? "text-red-500 animate-pulse" : "text-yellow-500"}`} />
                    <span className={`text-2xl font-bold ${timeLeft <= 10 ? "text-red-500" : ""}`}>{timeLeft}s</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Trophy className="h-6 w-6 text-yellow-500" />
                    <span className="text-2xl font-bold">
                      {score}/{challenges.length}
                    </span>
                  </div>
                </div>
                <Progress value={progress} className="h-2" />
                <p className="text-sm text-muted-foreground text-center mt-2">
                  Pregunta {currentIndex + 1} de {challenges.length}
                </p>
              </CardContent>
            </Card>

            {/* Pregunta actual */}
            <Card className="border-2 border-primary/50 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-xs">
                    {currentChallenge.type === "email"
                      ? "Correo Electrónico"
                      : currentChallenge.type === "sms"
                        ? "SMS"
                        : "URL"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-6 rounded-lg bg-muted/50 min-h-[150px] flex flex-col justify-center">
                  {currentChallenge.sender && (
                    <p className="text-sm text-muted-foreground mb-2">De: {currentChallenge.sender}</p>
                  )}
                  <p className="text-lg leading-relaxed">{currentChallenge.content}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button
                    onClick={() => handleAnswer(false)}
                    size="lg"
                    variant="outline"
                    className="h-20 text-lg border-2 hover:border-green-500 hover:bg-green-500/10"
                  >
                    <CheckCircle2 className="mr-2 h-6 w-6 text-green-500" />
                    Legítimo
                  </Button>
                  <Button
                    onClick={() => handleAnswer(true)}
                    size="lg"
                    variant="outline"
                    className="h-20 text-lg border-2 hover:border-red-500 hover:bg-red-500/10"
                  >
                    <XCircle className="mr-2 h-6 w-6 text-red-500" />
                    Phishing
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {gameState === "finished" && (
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-center text-2xl">¡Tiempo Agotado!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center gap-3">
                  <Trophy
                    className="h-16 w-16"
                    style={{
                      color: finalScorePercent >= 80 ? "#22c55e" : finalScorePercent >= 60 ? "#eab308" : "#ef4444",
                    }}
                  />
                  <div
                    className="text-6xl font-bold"
                    style={{
                      color: finalScorePercent >= 80 ? "#22c55e" : finalScorePercent >= 60 ? "#eab308" : "#ef4444",
                    }}
                  >
                    {finalScorePercent}%
                  </div>
                </div>
                <p className="text-lg">
                  Respondiste correctamente {score} de {challenges.length} preguntas
                </p>
                <p className="text-muted-foreground">
                  {finalScorePercent >= 80
                    ? "¡Excelente! Tienes gran habilidad para detectar phishing bajo presión."
                    : finalScorePercent >= 60
                      ? "Buen trabajo, pero practica más para mejorar tu velocidad."
                      : "Necesitas más práctica. Revisa los módulos de aprendizaje."}
                </p>
              </div>

              <div className="max-h-[400px] overflow-y-auto space-y-3">
                <h3 className="font-semibold text-lg mb-3">Revisión de Respuestas:</h3>
                {answers.map((answer, idx) => (
                  <Alert
                    key={idx}
                    className={
                      answer.correct ? "border-green-500/50 bg-green-500/10" : "border-red-500/50 bg-red-500/10"
                    }
                  >
                    <div className="flex items-start gap-2">
                      {answer.correct ? (
                        <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="text-xs">
                            {answer.challenge.type === "email"
                              ? "Email"
                              : answer.challenge.type === "sms"
                                ? "SMS"
                                : "URL"}
                          </Badge>
                          <span className="text-xs font-medium">{answer.correct ? "Correcto" : "Incorrecto"}</span>
                        </div>
                        <p className="text-sm mb-2">{answer.challenge.content}</p>
                        <AlertDescription className="text-xs">
                          <strong>{answer.challenge.isPhishing ? "Es phishing: " : "Es legítimo: "}</strong>
                          {answer.challenge.explanation}
                        </AlertDescription>
                      </div>
                    </div>
                  </Alert>
                ))}
              </div>

              <div className="flex gap-4 justify-center">
                <Button onClick={startGame} variant="outline" size="lg">
                  Jugar de Nuevo
                </Button>
                <Link href="/laboratorio">
                  <Button className="bg-uabc-green hover:bg-uabc-green/90 text-white" size="lg">
                    Volver a Laboratorios
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
