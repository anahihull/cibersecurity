"use client"

import { useEffect } from "react"
import { useProgressStore } from "@/lib/progress-store"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

interface ModuleProgressProps {
  moduleId: string
}

export function ModuleProgress({ moduleId }: ModuleProgressProps) {
  const { progress, completeModule } = useProgressStore()
  const isCompleted = progress.completedModules.includes(moduleId)

  useEffect(() => {
    // Auto-mark as completed after 30 seconds on the page
    const timer = setTimeout(() => {
      if (!isCompleted) {
        completeModule(moduleId)
      }
    }, 30000)

    return () => clearTimeout(timer)
  }, [moduleId, isCompleted, completeModule])

  if (isCompleted) {
    return (
      <Card className="border-2 border-success bg-success/5">
        <CardContent className="flex items-center gap-3 p-4">
          <CheckCircle2 className="h-5 w-5 text-success shrink-0" />
          <span className="text-sm font-medium text-success">Has completado este módulo</span>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-2 border-primary/30">
      <CardContent className="p-4">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">¿Terminaste de leer este módulo?</p>
          <Button
            onClick={() => completeModule(moduleId)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground shrink-0"
          >
            Marcar como Completado
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
