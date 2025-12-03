import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { getQuizById, quizzes } from "@/lib/quiz-data"
import { QuizComponent } from "@/components/quiz-component"
import { ArrowLeft, FileQuestion } from "lucide-react"
import { notFound } from "next/navigation"

export function generateStaticParams() {
  return quizzes.map((quiz) => ({
    id: quiz.id,
  }))
}

export default async function QuizPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const quiz = getQuizById(id)

  if (!quiz) {
    notFound()
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12">
        {/* Quiz Container */}
        <div className="container max-w-4xl mx-auto px-4">
          {/* Back Button */}
          <Button variant="ghost" className="mb-6 gap-2" asChild>
            <Link href="/evaluaciones">
              <ArrowLeft className="h-4 w-4" />
              Volver a Evaluaciones
            </Link>
          </Button>

          {/* Quiz Header */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-xl bg-secondary/20 flex items-center justify-center">
                <FileQuestion className="h-8 w-8 text-secondary-foreground" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{quiz.title}</h1>
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="outline" className="bg-muted">
                    {quiz.questions.length} preguntas
                  </Badge>
                  <Badge variant="outline">Aprobar con {quiz.passingScore}%</Badge>
                </div>
              </div>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">{quiz.description}</p>
          </div>

          {/* Quiz Component */}
          <QuizComponent quiz={quiz} />
        </div>
      </main>

      <Footer />
    </div>
  )
}
