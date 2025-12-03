import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { modules } from "@/lib/modules-data"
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
  Clock,
  TrendingUp,
  CheckCircle2,
} from "lucide-react"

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

const levelConfig = {
  beginner: { label: "Principiante", color: "bg-success/10 text-success border-success/20" },
  intermediate: { label: "Intermedio", color: "bg-secondary/20 text-secondary-foreground border-secondary/30" },
  advanced: { label: "Avanzado", color: "bg-destructive/10 text-destructive border-destructive/20" },
}

export default function ModulosPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/5 py-16 border-b border-border">
          <div className="container mx-auto">
            <div className="max-w-3xl mx-auto">
              <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
                9 Módulos Educativos
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground text-balance">
                Módulos de Aprendizaje
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed text-balance">
                Aprende a identificar y prevenir diferentes tipos de ataques de phishing. Cada módulo incluye teoría,
                ejemplos reales y elementos interactivos para reforzar tu aprendizaje.
              </p>
            </div>
          </div>
        </section>

        {/* Progress Overview */}
        <section className="py-8 bg-muted/30 border-b border-border">
          <div className="container mx-auto">
            <div className="flex flex-wrap items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">0/9</div>
                  <div className="text-sm text-muted-foreground">Módulos Completados</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-secondary-foreground" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">~2 hrs</div>
                  <div className="text-sm text-muted-foreground">Tiempo Total</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-success" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">0%</div>
                  <div className="text-sm text-muted-foreground">Progreso</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Modules Grid */}
        <section className="py-16">
          <div className="container mx-auto">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {modules.map((module, index) => {
                const Icon = iconMap[module.icon] || Info
                const levelStyle = levelConfig[module.level]

                return (
                  <Card key={module.id} className="flex flex-col hover:shadow-lg transition-shadow group">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-3">
                        <div
                          className={`w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform`}
                        >
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <Badge variant="outline" className={levelStyle.color}>
                          {levelStyle.label}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl text-foreground">{module.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-1">{module.description}</p>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                        <Clock className="h-4 w-4" />
                        <span>{module.duration}</span>
                      </div>

                      <Button
                        className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                        variant="outline"
                        asChild
                      >
                        <Link href={`/modulos/${module.id}`}>Comenzar Módulo</Link>
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Learning Path */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-4 text-center text-foreground">Ruta de Aprendizaje Recomendada</h2>
              <p className="text-center text-muted-foreground mb-12 leading-relaxed">
                Sigue esta secuencia para un aprendizaje progresivo y efectivo
              </p>

              <div className="space-y-4">
                {["beginner", "intermediate", "advanced"].map((level) => {
                  const levelStyle = levelConfig[level as keyof typeof levelConfig]
                  const modulesInLevel = modules.filter((m) => m.level === level)

                  return (
                    <Card key={level} className="border-2">
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <Badge variant="outline" className={levelStyle.color}>
                            {levelStyle.label}
                          </Badge>
                          <span className="text-sm text-muted-foreground">{modulesInLevel.length} módulos</span>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {modulesInLevel.map((module) => (
                            <li key={module.id} className="flex items-center gap-2 text-sm">
                              <div className="w-2 h-2 rounded-full bg-primary" />
                              <span className="text-foreground">{module.title}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
