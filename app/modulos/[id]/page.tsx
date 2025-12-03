import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { getModuleById, modules } from "@/lib/modules-data"
import {
  Info,
  Mail,
  Smartphone,
  Phone,
  Users,
  Briefcase,
  Lock,
  Bug,
  Target,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  BookOpen,
} from "lucide-react"
import { notFound } from "next/navigation"
import { ModuleProgress } from "@/components/module-progress"

const iconMap: Record<string, any> = {
  info: Info,
  mail: Mail,
  smartphone: Smartphone,
  phone: Phone,
  users: Users,
  briefcase: Briefcase,
  lock: Lock,
  bug: Bug,
  target: Target,
}

export function generateStaticParams() {
  return modules.map((module) => ({
    id: module.id,
  }))
}

export default async function ModuleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const module = getModuleById(id)

  if (!module) {
    notFound()
  }

  const Icon = iconMap[module.icon] || Info
  const currentIndex = modules.findIndex((m) => m.id === id)
  const previousModule = currentIndex > 0 ? modules[currentIndex - 1] : null
  const nextModule = currentIndex < modules.length - 1 ? modules[currentIndex + 1] : null

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12">
        <div className="container max-w-5xl mx-auto px-4">
          {/* Back Button */}
          <Button variant="ghost" className="mb-6 gap-2" asChild>
            <Link href="/modulos">
              <ArrowLeft className="h-4 w-4" />
              Volver a Módulos
            </Link>
          </Button>

          {/* Module Header */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                <Icon className="h-8 w-8 text-primary" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{module.title}</h1>
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="outline" className="bg-muted">
                    {module.duration}
                  </Badge>
                  <Badge variant="outline">
                    Módulo {currentIndex + 1} de {modules.length}
                  </Badge>
                </div>
              </div>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">{module.description}</p>
          </div>

          {/* Introduction */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Introducción
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground leading-relaxed">{module.content.introduction}</p>
            </CardContent>
          </Card>

          {/* Key Points */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-success" />
                Puntos Clave
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {module.content.keyPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-success/10 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="h-4 w-4 text-success" />
                    </div>
                    <span className="text-foreground leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Examples */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4 text-foreground">Ejemplos Prácticos</h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              A continuación encontrarás ejemplos reales de este tipo de ataque. Identifica las señales de alerta en
              cada caso.
            </p>

            <div className="space-y-6">
              {module.content.examples.map((example, index) => (
                <Card
                  key={index}
                  className={`border-2 ${
                    example.isPhishing ? "border-destructive/30 bg-destructive/5" : "border-success/30 bg-success/5"
                  }`}
                >
                  <CardHeader>
                    <div className="flex items-start gap-3">
                      {example.isPhishing ? (
                        <div className="w-10 h-10 rounded-full bg-destructive/20 flex items-center justify-center shrink-0">
                          <AlertTriangle className="h-5 w-5 text-destructive" />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center shrink-0">
                          <ShieldCheck className="h-5 w-5 text-success" />
                        </div>
                      )}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle className="text-lg">{example.title}</CardTitle>
                          <Badge
                            variant={example.isPhishing ? "destructive" : "default"}
                            className={!example.isPhishing ? "bg-success text-success-foreground" : ""}
                          >
                            {example.isPhishing ? "PHISHING" : "LEGÍTIMO"}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">{example.description}</p>
                      </div>
                    </div>
                  </CardHeader>

                  {example.redFlags.length > 0 && (
                    <CardContent>
                      <Alert className="bg-background border-destructive/30">
                        <AlertTriangle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
                        <AlertDescription>
                          <span className="font-semibold text-foreground block mb-2">Señales de Alerta:</span>
                          <ul className="space-y-1 text-sm">
                            {example.redFlags.map((flag, flagIndex) => (
                              <li key={flagIndex} className="flex items-start gap-2">
                                <XCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
                                <span className="text-muted-foreground">{flag}</span>
                              </li>
                            ))}
                          </ul>
                        </AlertDescription>
                      </Alert>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          </div>

          {/* Prevention Tips */}
          <Card className="mb-8 border-2 border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" />
                Cómo Prevenirlo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {module.content.prevention.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <ShieldCheck className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-foreground leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Progress Tracking */}
          <ModuleProgress moduleId={id} />

          <Separator className="my-8" />

          {/* Navigation */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {previousModule ? (
              <Button variant="outline" className="gap-2 w-full sm:w-auto bg-transparent" asChild>
                <Link href={`/modulos/${previousModule.id}`}>
                  <ArrowLeft className="h-4 w-4" />
                  Anterior: {previousModule.title}
                </Link>
              </Button>
            ) : (
              <div />
            )}

            <Button className="gap-2 w-full sm:w-auto" asChild>
              <Link href="/evaluaciones">Realizar Evaluación</Link>
            </Button>

            {nextModule ? (
              <Button variant="outline" className="gap-2 w-full sm:w-auto bg-transparent" asChild>
                <Link href={`/modulos/${nextModule.id}`}>
                  Siguiente: {nextModule.title}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            ) : (
              <div />
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
