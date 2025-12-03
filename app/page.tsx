import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  BookOpen,
  FileQuestion,
  Microscope,
  Award,
  AlertTriangle,
  Mail,
  Smartphone,
  LinkIcon,
  Lock,
  Users,
  Target,
  ChevronRight,
} from "lucide-react"

export default function HomePage() {
  const features = [
    {
      icon: BookOpen,
      title: "Módulos Teóricos",
      description: "Aprende sobre los diferentes tipos de phishing con ejemplos reales",
      color: "bg-primary/10 text-primary",
    },
    {
      icon: FileQuestion,
      title: "Evaluaciones",
      description: "Pon a prueba tus conocimientos con cuestionarios interactivos",
      color: "bg-secondary/20 text-secondary-foreground",
    },
    {
      icon: Microscope,
      title: "Laboratorio",
      description: "Practica en un entorno seguro identificando amenazas reales",
      color: "bg-primary/10 text-primary",
    },
    {
      icon: Award,
      title: "Certificación",
      description: "Obtén tu certificado al completar todos los módulos",
      color: "bg-secondary/20 text-secondary-foreground",
    },
  ]

  const threats = [
    { icon: Mail, label: "Correo Electrónico" },
    { icon: Smartphone, label: "SMS/WhatsApp" },
    { icon: LinkIcon, label: "Enlaces Falsos" },
    { icon: Lock, label: "Páginas Falsas" },
  ]

  const stats = [
    { value: "9", label: "Módulos Educativos" },
    { value: "100+", label: "Ejemplos Prácticos" },
    { value: "24/7", label: "Acceso Ilimitado" },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background py-20 md:py-32">
        <div className="container mx-auto px-4 relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
              Centro Oficial de Capacitación UABC
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6 text-foreground">
              Centro de Aprendizaje <span className="text-primary">Antiphishing</span> UABC
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground text-balance mb-8 leading-relaxed max-w-2xl mx-auto">
              Aprende a identificar y prevenir ataques de phishing mediante módulos interactivos, simulaciones prácticas
              y evaluaciones diseñadas especialmente para la comunidad universitaria.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                <Link href="/modulos">
                  Iniciar Curso
                  <ChevronRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="gap-2 bg-transparent" asChild>
                <Link href="/laboratorio">
                  <Microscope className="h-5 w-5" />
                  Entrar al Laboratorio
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 mt-16 max-w-2xl mx-auto">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-xs md:text-sm text-muted-foreground text-center">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
          style={{ animationDelay: "2s" }}
        />
      </section>

      {/* Threat Alert Section */}
      <section className="py-12 bg-destructive/5 border-y border-destructive/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-6 max-w-5xl mx-auto">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-destructive/10 shrink-0">
              <AlertTriangle className="h-8 w-8 text-destructive animate-pulse-glow" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold mb-2 text-foreground">El phishing es una amenaza real</h3>
              <p className="text-muted-foreground leading-relaxed">
                Cada día, miles de personas caen víctimas de ataques de phishing que roban credenciales, instalan
                malware o comprometen información sensible. Protege tu cuenta universitaria y datos personales.
              </p>
            </div>
            <Button variant="destructive" className="shrink-0" asChild>
              <Link href="/modulos">Aprende a Protegerte</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground text-balance">¿Qué aprenderás?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
              Un programa completo diseñado para todos los niveles de conocimiento
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card key={index} className="border-2 hover:border-primary/50 transition-all hover:shadow-lg group">
                <CardContent className="p-6">
                  <div
                    className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Threats Types */}
          <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20 max-w-5xl mx-auto">
            <CardContent className="p-8 md:p-12">
              <div className="text-center mb-8">
                <h3 className="text-2xl md:text-3xl font-bold mb-3 text-foreground">
                  Tipos de amenazas que identificarás
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Aprenderás a reconocer las técnicas más comunes utilizadas por los atacantes
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {threats.map((threat, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center gap-3 p-4 rounded-lg bg-background/50 hover:bg-background transition-colors"
                  >
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                      <threat.icon className="h-7 w-7 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-center text-foreground">{threat.label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Target className="h-16 w-16 mx-auto mb-6 opacity-90" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">¿Listo para proteger tu información?</h2>
            <p className="text-lg mb-8 opacity-90 text-balance leading-relaxed">
              Comienza ahora tu capacitación en ciberseguridad y conviértete en un usuario consciente de las amenazas
              digitales.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="gap-2 bg-background text-foreground hover:bg-background/90"
                asChild
              >
                <Link href="/modulos">
                  <BookOpen className="h-5 w-5" />
                  Comenzar Módulos
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                asChild
              >
                <Link href="/evaluaciones">
                  <FileQuestion className="h-5 w-5" />
                  Realizar Prueba
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* For Who Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">¿Para quién es este curso?</h2>
              <p className="text-lg text-muted-foreground text-balance leading-relaxed">
                Este programa está diseñado para toda la comunidad UABC
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Docentes",
                  description: "Protege tu cuenta institucional y aprende a identificar correos fraudulentos",
                },
                {
                  title: "Personal Administrativo",
                  description: "Previene ataques dirigidos y protege información sensible de la universidad",
                },
                {
                  title: "Técnicos y Analistas",
                  description: "Refuerza tus conocimientos en seguridad y aprende técnicas avanzadas",
                },
              ].map((audience, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <h3 className="font-bold text-lg mb-2 text-foreground">{audience.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{audience.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Equipo de Desarrollo</h2>
              <p className="text-lg text-muted-foreground text-balance leading-relaxed">
                Este proyecto fue desarrollado por la comunidad académica de la UABC
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  name: "Mario Héctor Zúñiga Pringle",
                  email: "mario.hector.zuniga.pringle@uabc.edu.mx",
                },
                {
                  name: "Elisa Figueroa López",
                  email: "elisa.figueroa@uabc.edu.mx",
                },
                {
                  name: "Alan Villalobos Aranda",
                  email: "alan.villalobos76@uabc.edu.mx",
                },
                {
                  name: "Fernando Pérez Flores",
                  email: "fernando.perez.flores@uabc.edu.mx",
                },
                {
                  name: "Mario Augusto Fernández García",
                  email: "a356755@uabc.edu.mx",
                },
                {
                  name: "Odalyz Marleen Solórzano Nassif",
                  email: "a366226@uabc.edu.mx",
                },
              ].map((member, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-lg mb-2 text-foreground">{member.name}</h3>
                    <a href={`mailto:${member.email}`} className="text-sm text-primary hover:underline break-all">
                      {member.email}
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
