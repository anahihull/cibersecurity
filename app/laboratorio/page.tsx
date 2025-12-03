import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Microscope, Mail, LinkIcon, MoveVertical, Zap } from "lucide-react"

export default function LaboratorioPage() {
  const labs = [
    {
      id: "inbox",
      title: "Bandeja de Entrada Simulada",
      description: "Analiza correos electrónicos reales y fraudulentos en un entorno seguro",
      icon: Mail,
      difficulty: "Principiante",
      duration: "15-20 min",
      href: "/laboratorio/inbox",
    },
    {
      id: "url-analysis",
      title: "Laboratorio de Análisis de URLs",
      description: "Aprende a identificar enlaces maliciosos y verificar la autenticidad de sitios web",
      icon: LinkIcon,
      difficulty: "Intermedio",
      duration: "10-15 min",
      href: "/laboratorio/url-analysis",
    },
    {
      id: "drag-drop",
      title: "Ejercicio de Clasificación",
      description: "Arrastra y clasifica mensajes como legítimos o phishing",
      icon: MoveVertical,
      difficulty: "Principiante",
      duration: "10 min",
      href: "/laboratorio/drag-drop",
    },
    {
      id: "time-challenge",
      title: "Juego Contrarreloj",
      description: "Identifica amenazas rápidamente antes de que se acabe el tiempo",
      icon: Zap,
      difficulty: "Avanzado",
      duration: "5 min",
      href: "/laboratorio/time-challenge",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/5 py-16 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
                Laboratorio Interactivo
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground text-balance">
                Practica en un Entorno Seguro
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed text-balance">
                Pon en práctica tus conocimientos con simulaciones realistas de ataques de phishing. Experimenta
                situaciones reales sin riesgo para tu información.
              </p>
            </div>
          </div>
        </section>

        {/* Labs Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mb-8 max-w-5xl mx-auto">
              <h2 className="text-2xl font-bold mb-2 text-foreground">Laboratorios Disponibles</h2>
              <p className="text-muted-foreground leading-relaxed">
                Cada laboratorio ofrece una experiencia práctica diferente para reforzar tu aprendizaje
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
              {labs.map((lab) => (
                <Card
                  key={lab.id}
                  className="flex flex-col hover:shadow-lg transition-shadow group border-2 hover:border-primary/50"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <lab.icon className="h-7 w-7 text-primary" />
                      </div>
                      <Badge variant="outline" className="bg-muted">
                        {lab.difficulty}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl text-foreground">{lab.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-1">{lab.description}</p>

                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                      <span>Duración: {lab.duration}</span>
                    </div>

                    <Button className="w-full gap-2" asChild>
                      <Link href={lab.href}>
                        <Microscope className="h-4 w-4" />
                        Iniciar Laboratorio
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center text-foreground">¿Por qué usar el Laboratorio?</h2>

              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Aprendizaje Práctico",
                    description: "Experimenta con ejemplos reales sin riesgo para tu información o sistemas",
                  },
                  {
                    title: "Retroalimentación Inmediata",
                    description: "Recibe explicaciones detalladas sobre cada decisión que tomes",
                  },
                  {
                    title: "Escenarios Realistas",
                    description: "Basados en ataques reales que ocurren diariamente",
                  },
                  {
                    title: "Práctica Ilimitada",
                    description: "Repite los ejercicios cuantas veces necesites para mejorar",
                  },
                ].map((benefit, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      </div>
                      <h3 className="font-bold text-lg mb-2 text-foreground">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
