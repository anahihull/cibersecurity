"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { simulatedEmails } from "@/lib/lab-data"
import { ArrowLeft, Mail, Clock, Paperclip, AlertTriangle, ShieldCheck, ShieldAlert } from "lucide-react"

export default function InboxLabPage() {
  const [selectedEmail, setSelectedEmail] = useState<string | null>(null)
  const [analyzedEmails, setAnalyzedEmails] = useState<Record<string, "phishing" | "safe">>({})
  const [showAnalysis, setShowAnalysis] = useState(false)

  const currentEmail = simulatedEmails.find((e) => e.id === selectedEmail)

  const handleAnalyze = (verdict: "phishing" | "safe") => {
    if (selectedEmail) {
      setAnalyzedEmails({ ...analyzedEmails, [selectedEmail]: verdict })
      setShowAnalysis(true)
    }
  }

  const handleNextEmail = () => {
    const currentIndex = simulatedEmails.findIndex((e) => e.id === selectedEmail)
    if (currentIndex < simulatedEmails.length - 1) {
      setSelectedEmail(simulatedEmails[currentIndex + 1].id)
      setShowAnalysis(false)
    }
  }

  const score = Object.entries(analyzedEmails).filter(([id, verdict]) => {
    const email = simulatedEmails.find((e) => e.id === id)
    return email && ((email.isPhishing && verdict === "phishing") || (!email.isPhishing && verdict === "safe"))
  }).length

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12">
        <div className="container max-w-7xl">
          <Button variant="ghost" className="mb-6 gap-2" asChild>
            <Link href="/laboratorio">
              <ArrowLeft className="h-4 w-4" />
              Volver al Laboratorio
            </Link>
          </Button>

          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Bandeja de Entrada Simulada</h1>
                <p className="text-muted-foreground">Analiza cada correo y determina si es legítimo o phishing</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Badge variant="outline" className="bg-muted">
                {Object.keys(analyzedEmails).length} / {simulatedEmails.length} analizados
              </Badge>
              <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                {score} correctos
              </Badge>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Email List */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-lg">Correos Recibidos</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  {simulatedEmails.map((email) => (
                    <button
                      key={email.id}
                      onClick={() => {
                        setSelectedEmail(email.id)
                        setShowAnalysis(false)
                      }}
                      className={`w-full p-4 text-left hover:bg-accent transition-colors ${
                        selectedEmail === email.id ? "bg-accent border-l-4 border-l-primary" : ""
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                            analyzedEmails[email.id]
                              ? (analyzedEmails[email.id] === (email.isPhishing ? "phishing" : "safe"))
                                ? "bg-success/20"
                                : "bg-destructive/20"
                              : "bg-muted"
                          }`}
                        >
                          <Mail
                            className={`h-5 w-5 ${
                              analyzedEmails[email.id]
                                ? (analyzedEmails[email.id] === (email.isPhishing ? "phishing" : "safe"))
                                  ? "text-success"
                                  : "text-destructive"
                                : "text-muted-foreground"
                            }`}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-semibold text-sm truncate text-foreground">{email.from}</p>
                            {email.hasAttachment && <Paperclip className="h-3 w-3 text-muted-foreground shrink-0" />}
                          </div>
                          <p className="text-sm font-medium truncate text-foreground mb-1">{email.subject}</p>
                          <p className="text-xs text-muted-foreground truncate">{email.preview}</p>
                          <p className="text-xs text-muted-foreground mt-1">{email.timestamp}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Email Content */}
            <div className="lg:col-span-2">
              {currentEmail ? (
                <Card>
                  <CardHeader>
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h2 className="text-2xl font-bold text-foreground mb-2">{currentEmail.subject}</h2>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>{currentEmail.timestamp}</span>
                          </div>
                        </div>
                        {currentEmail.hasAttachment && (
                          <Badge variant="outline" className="flex items-center gap-1">
                            <Paperclip className="h-3 w-3" />
                            {currentEmail.attachmentName}
                          </Badge>
                        )}
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-muted-foreground">De:</span>
                          <span className="font-medium text-foreground">{currentEmail.from}</span>
                          <Badge variant="outline" className="font-mono text-xs">
                            {currentEmail.fromEmail}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <Separator />

                  <CardContent className="pt-6">
                    <div className="mb-6">
                      <pre className="whitespace-pre-wrap font-sans text-foreground leading-relaxed">
                        {currentEmail.fullContent}
                      </pre>

                      {currentEmail.links && currentEmail.links.length > 0 && (
                        <div className="mt-6 p-4 bg-muted rounded-lg">
                          <p className="text-sm font-semibold mb-2 text-foreground">Enlaces en este correo:</p>
                          <ul className="space-y-2">
                            {currentEmail.links.map((link, index) => (
                              <li key={index} className="text-sm">
                                <span className="text-foreground">{link.text}: </span>
                                <span className="font-mono text-xs text-muted-foreground break-all">{link.url}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {!showAnalysis ? (
                      <div className="space-y-4">
                        <p className="font-semibold text-foreground">¿Este correo es legítimo o phishing?</p>
                        <div className="grid grid-cols-2 gap-4">
                          <Button
                            onClick={() => handleAnalyze("safe")}
                            variant="outline"
                            className="h-auto py-4 flex-col gap-2 hover:border-success hover:bg-success/10"
                          >
                            <ShieldCheck className="h-6 w-6 text-success" />
                            <span>Correo Legítimo</span>
                          </Button>
                          <Button
                            onClick={() => handleAnalyze("phishing")}
                            variant="outline"
                            className="h-auto py-4 flex-col gap-2 hover:border-destructive hover:bg-destructive/10"
                          >
                            <ShieldAlert className="h-6 w-6 text-destructive" />
                            <span>Intento de Phishing</span>
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <Alert
                          className={
                            (currentEmail.isPhishing && analyzedEmails[currentEmail.id] === "phishing") ||
                            (!currentEmail.isPhishing && analyzedEmails[currentEmail.id] === "safe")
                              ? "bg-success/10 border-success/30"
                              : "bg-destructive/10 border-destructive/30"
                          }
                        >
                          {(currentEmail.isPhishing && analyzedEmails[currentEmail.id] === "phishing") ||
                          (!currentEmail.isPhishing && analyzedEmails[currentEmail.id] === "safe") ? (
                            <ShieldCheck className="h-4 w-4 text-success" />
                          ) : (
                            <AlertTriangle className="h-4 w-4 text-destructive" />
                          )}
                          <AlertDescription>
                            <p className="font-semibold mb-2 text-foreground">
                              {(currentEmail.isPhishing && analyzedEmails[currentEmail.id] === "phishing") ||
                              (!currentEmail.isPhishing && analyzedEmails[currentEmail.id] === "safe")
                                ? "¡Correcto!"
                                : "Incorrecto"}
                            </p>
                            <p className="text-sm text-foreground mb-3">
                              Este correo es {currentEmail.isPhishing ? "PHISHING" : "LEGÍTIMO"}.
                            </p>

                            {currentEmail.isPhishing && currentEmail.redFlags.length > 0 && (
                              <div>
                                <p className="text-sm font-semibold mb-2 text-foreground">
                                  Señales de alerta identificadas:
                                </p>
                                <ul className="space-y-1">
                                  {currentEmail.redFlags.map((flag, index) => (
                                    <li key={index} className="flex items-start gap-2 text-sm">
                                      <AlertTriangle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
                                      <span className="text-muted-foreground">{flag}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {!currentEmail.isPhishing && (
                              <p className="text-sm text-muted-foreground">
                                Este correo proviene del dominio oficial de UABC y no contiene solicitudes sospechosas.
                              </p>
                            )}
                          </AlertDescription>
                        </Alert>

                        <Button onClick={handleNextEmail} className="w-full">
                          {selectedEmail === simulatedEmails[simulatedEmails.length - 1].id
                            ? "Finalizar Laboratorio"
                            : "Siguiente Correo"}
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Mail className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-lg text-muted-foreground">
                      Selecciona un correo de la lista para comenzar el análisis
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
