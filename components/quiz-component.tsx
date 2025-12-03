"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import type { Quiz } from "@/lib/quiz-data"
import { CheckCircle2, XCircle, AlertTriangle, Trophy, RotateCcw, ArrowRight } from "lucide-react"
import { useProgressStore } from "@/lib/progress-store"

interface QuizComponentProps {
  quiz: Quiz
}

export function QuizComponent({ quiz }: QuizComponentProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({})
  const [showResults, setShowResults] = useState(false)
  const [showExplanation, setShowExplanation] = useState<Record<number, boolean>>({})

  const { saveQuizScore } = useProgressStore()

  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100
  const question = quiz.questions[currentQuestion]
  const hasAnswered = selectedAnswers[currentQuestion] !== undefined
  const isLastQuestion = currentQuestion === quiz.questions.length - 1

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswers({ ...selectedAnswers, [currentQuestion]: answerIndex })
    setShowExplanation({ ...showExplanation, [currentQuestion]: true })
  }

  const handleNext = () => {
    if (isLastQuestion) {
      const score = calculateScore()
      saveQuizScore(quiz.id, score)
      setShowResults(true)
    } else {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleReset = () => {
    setCurrentQuestion(0)
    setSelectedAnswers({})
    setShowResults(false)
    setShowExplanation({})
  }

  const calculateScore = () => {
    let correct = 0
    quiz.questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correctAnswer) {
        correct++
      }
    })
    return Math.round((correct / quiz.questions.length) * 100)
  }

  const score = calculateScore()
  const passed = score >= quiz.passingScore

  if (showResults) {
    return (
      <div className="space-y-6">
        <Card className={`border-2 ${passed ? "border-success bg-success/5" : "border-destructive bg-destructive/5"}`}>
          <CardHeader>
            <div className="flex items-center justify-center mb-4">
              {passed ? (
                <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center">
                  <Trophy className="h-10 w-10 text-success" />
                </div>
              ) : (
                <div className="w-20 h-20 rounded-full bg-destructive/20 flex items-center justify-center">
                  <XCircle className="h-10 w-10 text-destructive" />
                </div>
              )}
            </div>
            <CardTitle className="text-center text-2xl">
              {passed ? "¡Felicidades! Has aprobado" : "Necesitas practicar más"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-6">
              <div className="text-5xl font-bold mb-2 text-foreground">{score}%</div>
              <p className="text-muted-foreground">
                Respondiste correctamente{" "}
                {Object.values(selectedAnswers).filter((ans, idx) => ans === quiz.questions[idx].correctAnswer).length}{" "}
                de {quiz.questions.length} preguntas
              </p>
              <p className="text-sm text-muted-foreground mt-2">Puntuación mínima para aprobar: {quiz.passingScore}%</p>
            </div>

            <div className="space-y-4">
              <Button onClick={handleReset} className="w-full gap-2">
                <RotateCcw className="h-4 w-4" />
                Reintentar Evaluación
              </Button>
              {passed && (
                <Alert className="bg-success/10 border-success/30">
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  <AlertDescription className="text-foreground">
                    Has demostrado un buen entendimiento del tema. Continúa con el siguiente módulo o laboratorio.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Review Answers */}
        <Card>
          <CardHeader>
            <CardTitle>Revisión de Respuestas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {quiz.questions.map((q, index) => {
              const userAnswer = selectedAnswers[index]
              const isCorrect = userAnswer === q.correctAnswer

              return (
                <div key={q.id} className="p-4 border rounded-lg">
                  <div className="flex items-start gap-3 mb-2">
                    {isCorrect ? (
                      <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-foreground mb-2">
                        {index + 1}. {q.question}
                      </p>
                      <p className="text-sm text-muted-foreground mb-2">
                        Tu respuesta:{" "}
                        <span className={isCorrect ? "text-success" : "text-destructive"}>
                          {q.options?.[userAnswer]}
                        </span>
                      </p>
                      {!isCorrect && (
                        <p className="text-sm text-success mb-2">
                          Respuesta correcta: {q.options?.[q.correctAnswer as number]}
                        </p>
                      )}
                      <Alert className="mt-2">
                        <AlertDescription className="text-sm">{q.explanation}</AlertDescription>
                      </Alert>
                    </div>
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Progress */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Pregunta {currentQuestion + 1} de {quiz.questions.length}
          </span>
          <span className="font-medium text-foreground">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline">
              {question.type === "multiple-choice"
                ? "Opción Múltiple"
                : question.type === "true-false"
                  ? "Verdadero/Falso"
                  : "Identificación"}
            </Badge>
          </div>
          <CardTitle className="text-xl text-foreground">{question.question}</CardTitle>
          {question.description && (
            <div className="mt-4 p-4 bg-muted rounded-lg">
              <p className="text-sm text-foreground whitespace-pre-wrap font-mono leading-relaxed">
                {question.description}
              </p>
            </div>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Options */}
          <div className="space-y-3">
            {question.options?.map((option, index) => {
              const isSelected = selectedAnswers[currentQuestion] === index
              const isCorrect = index === question.correctAnswer
              const showResult = hasAnswered && showExplanation[currentQuestion]

              return (
                <button
                  key={index}
                  onClick={() => !hasAnswered && handleAnswer(index)}
                  disabled={hasAnswered}
                  className={`w-full p-4 text-left border-2 rounded-lg transition-all ${
                    !hasAnswered ? "hover:border-primary hover:bg-accent cursor-pointer" : "cursor-default"
                  } ${
                    isSelected && !showResult
                      ? "border-primary bg-accent"
                      : showResult && isSelected && isCorrect
                        ? "border-success bg-success/10"
                        : showResult && isSelected && !isCorrect
                          ? "border-destructive bg-destructive/10"
                          : showResult && !isSelected && isCorrect
                            ? "border-success bg-success/5"
                            : "border-border"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        showResult && isSelected && isCorrect
                          ? "border-success bg-success text-success-foreground"
                          : showResult && isSelected && !isCorrect
                            ? "border-destructive bg-destructive text-destructive-foreground"
                            : showResult && !isSelected && isCorrect
                              ? "border-success bg-success/20 text-success"
                              : isSelected
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-muted-foreground"
                      }`}
                    >
                      {showResult && isSelected && isCorrect && <CheckCircle2 className="h-5 w-5" />}
                      {showResult && isSelected && !isCorrect && <XCircle className="h-5 w-5" />}
                      {showResult && !isSelected && isCorrect && <CheckCircle2 className="h-5 w-5" />}
                      {!showResult && <span className="text-sm font-medium">{String.fromCharCode(65 + index)}</span>}
                    </div>
                    <span className="text-foreground">{option}</span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Explanation */}
          {hasAnswered && showExplanation[currentQuestion] && (
            <Alert
              className={
                selectedAnswers[currentQuestion] === question.correctAnswer
                  ? "bg-success/10 border-success/30"
                  : "bg-destructive/10 border-destructive/30"
              }
            >
              {selectedAnswers[currentQuestion] === question.correctAnswer ? (
                <CheckCircle2 className="h-4 w-4 text-success" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-destructive" />
              )}
              <AlertDescription>
                <p className="font-semibold mb-2 text-foreground">
                  {selectedAnswers[currentQuestion] === question.correctAnswer ? "¡Correcto!" : "Incorrecto"}
                </p>
                <p className="text-sm text-foreground">{question.explanation}</p>
                {question.redFlags && question.redFlags.length > 0 && (
                  <div className="mt-3">
                    <p className="text-sm font-semibold mb-1 text-foreground">Señales de alerta:</p>
                    <ul className="text-sm space-y-1">
                      {question.redFlags.map((flag, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <AlertTriangle className="h-3 w-3 text-destructive shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{flag}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </AlertDescription>
            </Alert>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between gap-4 pt-4">
            <Button variant="outline" onClick={handlePrevious} disabled={currentQuestion === 0}>
              Anterior
            </Button>
            <Button onClick={handleNext} disabled={!hasAnswered} className="gap-2">
              {isLastQuestion ? "Ver Resultados" : "Siguiente"}
              {!isLastQuestion && <ArrowRight className="h-4 w-4" />}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
