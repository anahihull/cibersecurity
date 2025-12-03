"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Link from "next/link"
import { urlSamples } from "@/lib/lab-data"
import { ArrowLeft, LinkIcon, ShieldCheck, ShieldAlert, AlertTriangle, CheckCircle2 } from "lucide-react"

export default function URLAnalysisPage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [analyzed, setAnalyzed] = useState<Record<number, "safe" | "unsafe">>({})
  const [showResult, setShowResult] = useState(false)

  const currentUrl = urlSamples[currentIndex]
  const hasAnswered = analyzed[currentIndex] !== undefined

  const handleAnalyze = (verdict: "safe" | "unsafe") => {
    setAnalyzed({ ...analyzed, [currentIndex]: verdict })
    setShowResult(true)
  }

  const handleNext = () => {
    if (currentIndex < urlSamples.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setShowResult(false)
    }
  }

  const score = Object.entries(analyzed).filter(([idx, verdict]) => {
    const url = urlSamples[Number.parseInt(idx)]
    return url && ((url.isSafe && verdict === "safe") || (!url.isSafe && verdict === "unsafe"))
  }).length

  const isCorrect =
    hasAnswered &&
    ((currentUrl.isSafe && analyzed[currentIndex] === "safe") ||
      (!currentUrl.isSafe && analyzed[currentIndex] === "unsafe"))

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12">
        <div className="container max-w-4xl">
          <Button variant="ghost" className="mb-6 gap-2" asChild>
            <Link href="/laboratorio">
              <ArrowLeft className="h-4 w-4" />
              Volver al Laboratorio
            </Link>
          </Button>

          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                <LinkIcon className="h-8 w-8 text-primary" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Laboratorio de Análisis de URLs</h1>
                <p className="text-muted-foreground">Aprende a identificar enlaces maliciosos y sitios web falsos</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Badge variant="outline" className="bg-muted">
                URL {currentIndex + 1} de {urlSamples.length}
              </Badge>
              <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                {score} correctos
              </Badge>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Analiza esta URL</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* URL Display */}
              <div className="p-6 bg-muted rounded-lg space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Texto del enlace:</p>
                  <div className="p-3 bg-background rounded border border-border">
                    <p className="font-medium text-primary">{currentUrl.displayUrl}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-2">URL real (al pasar el cursor):</p>
                  <div className="p-3 bg-background rounded border border-border">
                    <p className="font-mono text-sm text-foreground break-all">{currentUrl.actualUrl}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Contexto:</p>
                  <p className="text-sm text-foreground">{currentUrl.description}</p>
                </div>
              </div>

              {/* Analysis */}
              {!showResult ? (
                <div className="space-y-4">
                  <p className="font-semibold text-foreground">¿Esta URL es segura?</p>
                  <div className="grid grid-cols-2 gap-4">
                    <Button
                      onClick={() => handleAnalyze("safe")}
                      variant="outline"
                      className="h-auto py-4 flex-col gap-2 hover:border-success hover:bg-success/10"
                    >
                      <ShieldCheck className="h-6 w-6 text-success" />
                      <span>URL Segura</span>
                    </Button>
                    <Button
                      onClick={() => handleAnalyze("unsafe")}
                      variant="outline"
                      className="h-auto py-4 flex-col gap-2 hover:border-destructive hover:bg-destructive/10"
                    >
                      <ShieldAlert className="h-6 w-6 text-destructive" />
                      <span>URL Peligrosa</span>
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <Alert
                    className={
                      isCorrect ? "bg-success/10 border-success/30" : "bg-destructive/10 border-destructive/30"
                    }
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="h-4 w-4 text-success" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                    )}
                    <AlertDescription>
                      <p className="font-semibold mb-2 text-foreground">{isCorrect ? "¡Correcto!" : "Incorrecto"}</p>
                      <p className="text-sm text-foreground mb-3">
                        Esta URL es {currentUrl.isSafe ? "SEGURA" : "PELIGROSA"}.
                      </p>
                      <p className="text-sm text-muted-foreground mb-3">{currentUrl.explanation}</p>

                      {currentUrl.redFlags.length > 0 && (
                        <div>
                          <p className="text-sm font-semibold mb-2 text-foreground">Señales de alerta:</p>
                          <ul className="space-y-1">
                            {currentUrl.redFlags.map((flag, index) => (
                              <li key={index} className="flex items-start gap-2 text-sm">
                                <AlertTriangle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
                                <span className="text-muted-foreground">{flag}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </AlertDescription>
                  </Alert>

                  <Button onClick={handleNext} className="w-full" disabled={currentIndex === urlSamples.length - 1}>
                    {currentIndex === urlSamples.length - 1 ? "Laboratorio Completado" : "Siguiente URL"}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tips */}
          <Card className="mt-6 border-2 border-primary/30">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" />
                Consejos para Analizar URLs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <span className="text-muted-foreground">
                    Siempre verifica el dominio completo, no solo el texto del enlace
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <span className="text-muted-foreground">
                    Pasa el cursor sobre los enlaces sin hacer clic para ver la URL real
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <span className="text-muted-foreground">Desconfía de enlaces acortados (bit.ly, tinyurl, etc.)</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <span className="text-muted-foreground">
                    HTTPS no garantiza que un sitio sea legítimo, también verifica el dominio
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <span className="text-muted-foreground">
                    Busca dominios similares pero con pequeñas variaciones (uabc.com.mx vs uabc.edu.mx)
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
