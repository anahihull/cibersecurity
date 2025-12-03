import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { quizzes } from "@/lib/quiz-data"
import { FileQuestion, CheckCircle2, Clock, Target } from "lucide-react"

export default function EvaluacionesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-secondary/10 via-background to-primary/5 py-16 border-b border-border">
          <div className="container mx-auto">
            <div className="max-w-3xl mx-auto">
              <Badge className="mb-4 bg-secondary/20 text-secondary-foreground hover:bg-secondary/30 border-secondary/30">
                Evaluaciones Interactivas
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground text-balance">
                Pon a Prueba tus Conocimientos
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed text-balance">
                Evalúa tu capacidad para identificar ataques de phishing con cuestionarios interactivos, ejercicios de
                identificación y retroalimentación inmediata en cada respuesta.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-8 bg-muted/30 border-b border-border">
          <div className="container mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <FileQuestion className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">{quizzes.length}</div>
                  <div className="text-xs text-muted-foreground">Evaluaciones</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Target className="h-5 w-5 text-secondary-foreground" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">0%</div>
                  <div className="text-xs text-muted-foreground">Completado</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                  <CheckCircle2 className="h-5 w-5 text-success" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">0/4</div>
                  <div className="text-xs text-muted-foreground">Aprobadas</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-destructive" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">~45m</div>
                  <div className="text-xs text-muted-foreground">Tiempo Total</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quizzes Grid */}
        <section className="py-16">
          <div className="container mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-2 text-foreground">Evaluaciones Disponibles</h2>
              <p className="text-muted-foreground leading-relaxed">
                Cada evaluación incluye preguntas de opción múltiple, ejercicios de identificación y retroalimentación
                detallada
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {quizzes.map((quiz) => (
                <Card key={quiz.id} className="flex flex-col hover:shadow-lg transition-shadow group">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FileQuestion className="h-6 w-6 text-secondary-foreground" />
                      </div>
                      <Badge variant="outline" className="bg-muted">
                        {quiz.questions.length} preguntas
                      </Badge>
                    </div>
                    <CardTitle className="text-xl text-foreground">{quiz.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-1">{quiz.description}</p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Puntuación mínima:</span>
                        <span className="font-medium text-foreground">{quiz.passingScore}%</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Tiempo estimado:</span>
                        <span className="font-medium text-foreground">~{quiz.questions.length * 2} min</span>
                      </div>
                    </div>

                    <Button className="w-full gap-2" asChild>
                      <Link href={`/evaluaciones/${quiz.id}`}>Comenzar Evaluación</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto">
            <div className="max-w-3xl mx-auto">
              <Card className="border-2 border-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    Cómo Funcionan las Evaluaciones
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary">1</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Responde cada pregunta</p>
                        <p className="text-sm text-muted-foreground">
                          Lee cuidadosamente y selecciona la respuesta que consideres correcta
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary">2</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Recibe retroalimentación inmediata</p>
                        <p className="text-sm text-muted-foreground">
                          Aprende de cada respuesta con explicaciones detalladas
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary">3</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Obtén tu puntuación</p>
                        <p className="text-sm text-muted-foreground">
                          Al finalizar, revisa tus resultados y las respuestas correctas
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary">4</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Reintentar sin límites</p>
                        <p className="text-sm text-muted-foreground">
                          Puedes realizar cada evaluación cuantas veces quieras
                        </p>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
