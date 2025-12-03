"use client"

import { useProgressStore } from "@/lib/progress-store"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Award, BookOpen, CheckCircle2, Download, Target, Trophy } from "lucide-react"
import Link from "next/link"
import { modules } from "@/lib/modules-data"
import { quizzes } from "@/lib/quiz-data"
import { labs } from "@/lib/lab-data"

export default function ProgresoPage() {
  const { progress, canEarnCertificate, calculateProgress } = useProgressStore()
  const totalProgress = calculateProgress()
  const canGetCertificate = canEarnCertificate()

  const handleDownloadCertificate = () => {
    // En una implementación real, esto generaría un PDF
    const userName = prompt("Ingrese su nombre completo para el certificado:") || "Usuario UABC"

    const certificateData = {
      name: userName,
      date: new Date().toLocaleDateString("es-MX", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      progress: totalProgress,
      institution: "Universidad Autónoma de Baja California",
    }

    // Simulación de descarga
    alert(
      `Certificado generado para: ${certificateData.name}\nFecha: ${certificateData.date}\nProgreso: ${certificateData.progress}%\n\nEn una implementación real, se descargaría un PDF profesional.`,
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-uabc-green/5">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center rounded-full bg-uabc-green/10 p-3 mb-4">
            <Trophy className="h-8 w-8 text-uabc-green" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-uabc-green to-uabc-gold bg-clip-text text-transparent">
            Tu Progreso
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Sigue tu avance en el programa de capacitación antiphishing
          </p>
        </div>

        {/* Progreso General */}
        <Card className="mb-8 border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-uabc-green" />
              Progreso General
            </CardTitle>
            <CardDescription>
              Completa todos los módulos, evaluaciones y laboratorios para obtener tu certificado
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Progreso Total</span>
                  <span className="text-2xl font-bold text-uabc-green">{totalProgress}%</span>
                </div>
                <Progress value={totalProgress} className="h-3" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="text-sm text-muted-foreground mb-1">Módulos Completados</div>
                  <div className="text-2xl font-bold text-uabc-green">{progress.completedModules.length}/9</div>
                </div>

                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="text-sm text-muted-foreground mb-1">Evaluaciones Realizadas</div>
                  <div className="text-2xl font-bold text-uabc-gold">{Object.keys(progress.quizScores).length}/4</div>
                </div>

                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="text-sm text-muted-foreground mb-1">Laboratorios Completados</div>
                  <div className="text-2xl font-bold text-blue-600">{Object.keys(progress.labResults).length}/2</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Certificado */}
        {canGetCertificate && (
          <Card className="mb-8 border-2 border-uabc-gold bg-gradient-to-br from-uabc-gold/5 to-transparent">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-uabc-gold" />
                Certificado Disponible
              </CardTitle>
              <CardDescription>¡Felicidades! Has completado el programa de capacitación</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex-1">
                  <p className="mb-4">
                    Has demostrado conocimiento excepcional en la identificación y prevención de ataques de phishing.
                    Descarga tu certificado oficial de "Usuario Consciente del Phishing - UABC".
                  </p>
                  <Button onClick={handleDownloadCertificate} className="bg-uabc-gold hover:bg-uabc-gold/90 text-white">
                    <Download className="mr-2 h-4 w-4" />
                    Descargar Certificado
                  </Button>
                </div>
                <div className="shrink-0">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-uabc-gold to-uabc-green flex items-center justify-center">
                    <Trophy className="h-16 w-16 text-white" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Módulos */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-uabc-green" />
              Módulos de Aprendizaje
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {modules.map((module) => {
                const isCompleted = progress.completedModules.includes(module.id)
                return (
                  <div
                    key={module.id}
                    className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {isCompleted ? (
                        <CheckCircle2 className="h-5 w-5 text-uabc-green shrink-0" />
                      ) : (
                        <div className="h-5 w-5 rounded-full border-2 border-muted-foreground/50 shrink-0" />
                      )}
                      <div>
                        <h3 className="font-medium">{module.title}</h3>
                        <p className="text-sm text-muted-foreground">{module.description}</p>
                      </div>
                    </div>
                    {isCompleted ? (
                      <Badge variant="outline" className="bg-uabc-green/10 text-uabc-green border-uabc-green/20">
                        Completado
                      </Badge>
                    ) : (
                      <Link href={`/modulos/${module.id}`}>
                        <Button variant="outline" size="sm">
                          Comenzar
                        </Button>
                      </Link>
                    )}
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Evaluaciones */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-uabc-gold" />
              Evaluaciones
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {quizzes.map((quiz) => {
                const score = progress.quizScores[quiz.id]
                const completed = score !== undefined

                return (
                  <div
                    key={quiz.id}
                    className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {completed ? (
                        <CheckCircle2 className="h-5 w-5 text-uabc-gold shrink-0" />
                      ) : (
                        <div className="h-5 w-5 rounded-full border-2 border-muted-foreground/50 shrink-0" />
                      )}
                      <div>
                        <h3 className="font-medium">{quiz.title}</h3>
                        <p className="text-sm text-muted-foreground">{quiz.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {completed && (
                        <Badge
                          variant="outline"
                          className={`${
                            score >= 80
                              ? "bg-green-500/10 text-green-600 border-green-500/20"
                              : score >= 70
                                ? "bg-uabc-gold/10 text-uabc-gold border-uabc-gold/20"
                                : "bg-red-500/10 text-red-600 border-red-500/20"
                          }`}
                        >
                          {score}%
                        </Badge>
                      )}
                      <Link href={`/evaluaciones/${quiz.id}`}>
                        <Button variant="outline" size="sm">
                          {completed ? "Reintentar" : "Comenzar"}
                        </Button>
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Laboratorios */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-blue-600" />
              Laboratorios Prácticos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {labs.map((lab) => {
                const result = progress.labResults[lab.id]
                const completed = result?.completed || false

                return (
                  <div
                    key={lab.id}
                    className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {completed ? (
                        <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0" />
                      ) : (
                        <div className="h-5 w-5 rounded-full border-2 border-muted-foreground/50 shrink-0" />
                      )}
                      <div>
                        <h3 className="font-medium">{lab.title}</h3>
                        <p className="text-sm text-muted-foreground">{lab.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {completed && result && (
                        <Badge variant="outline" className="bg-blue-500/10 text-blue-600 border-blue-500/20">
                          {result.score}%
                        </Badge>
                      )}
                      <Link href={lab.href}>
                        <Button variant="outline" size="sm">
                          {completed ? "Repetir" : "Comenzar"}
                        </Button>
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Requisitos para el certificado */}
        {!canGetCertificate && (
          <div className="mt-8 p-6 rounded-lg bg-muted/50 border">
            <h3 className="font-semibold mb-3">Requisitos para obtener el certificado:</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                {progress.completedModules.length >= 9 ? (
                  <CheckCircle2 className="h-4 w-4 text-uabc-green" />
                ) : (
                  <div className="h-4 w-4 rounded-full border-2 border-muted-foreground/50" />
                )}
                <span>Completar los 9 módulos de aprendizaje</span>
              </li>
              <li className="flex items-center gap-2">
                {Object.keys(progress.quizScores).length >= 4 &&
                Object.values(progress.quizScores).every((score) => score >= 70) ? (
                  <CheckCircle2 className="h-4 w-4 text-uabc-green" />
                ) : (
                  <div className="h-4 w-4 rounded-full border-2 border-muted-foreground/50" />
                )}
                <span>Aprobar las 4 evaluaciones con al menos 70%</span>
              </li>
              <li className="flex items-center gap-2">
                {Object.keys(progress.labResults).length >= 2 ? (
                  <CheckCircle2 className="h-4 w-4 text-uabc-green" />
                ) : (
                  <div className="h-4 w-4 rounded-full border-2 border-muted-foreground/50" />
                )}
                <span>Completar los 2 laboratorios prácticos</span>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
