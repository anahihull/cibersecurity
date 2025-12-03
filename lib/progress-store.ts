"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface UserProgress {
  completedModules: string[]
  quizScores: Record<string, number>
  labResults: Record<string, { completed: boolean; score: number; timestamp: number }>
  totalProgress: number
  certificateEarned: boolean
}

interface ProgressStore {
  progress: UserProgress
  completeModule: (moduleId: string) => void
  saveQuizScore: (quizId: string, score: number) => void
  saveLabResult: (labId: string, score: number) => void
  calculateProgress: () => number
  canEarnCertificate: () => boolean
  resetProgress: () => void
}

const initialProgress: UserProgress = {
  completedModules: [],
  quizScores: {},
  labResults: {},
  totalProgress: 0,
  certificateEarned: false,
}

export const useProgressStore = create<ProgressStore>()(
  persist(
    (set, get) => ({
      progress: initialProgress,

      completeModule: (moduleId: string) => {
        set((state) => {
          const completedModules = state.progress.completedModules.includes(moduleId)
            ? state.progress.completedModules
            : [...state.progress.completedModules, moduleId]

          const totalProgress = get().calculateProgress()

          return {
            progress: {
              ...state.progress,
              completedModules,
              totalProgress,
            },
          }
        })
      },

      saveQuizScore: (quizId: string, score: number) => {
        set((state) => {
          const quizScores = { ...state.progress.quizScores, [quizId]: score }
          const totalProgress = get().calculateProgress()
          const certificateEarned = get().canEarnCertificate()

          return {
            progress: {
              ...state.progress,
              quizScores,
              totalProgress,
              certificateEarned,
            },
          }
        })
      },

      saveLabResult: (labId: string, score: number) => {
        set((state) => {
          const labResults = {
            ...state.progress.labResults,
            [labId]: { completed: true, score, timestamp: Date.now() },
          }
          const totalProgress = get().calculateProgress()
          const certificateEarned = get().canEarnCertificate()

          return {
            progress: {
              ...state.progress,
              labResults,
              totalProgress,
              certificateEarned,
            },
          }
        })
      },

      calculateProgress: () => {
        const state = get().progress

        // 9 módulos × 11.11% cada uno
        const moduleProgress = (state.completedModules.length / 9) * 100 * 0.4

        // 4 evaluaciones × 25% cada una
        const quizCount = Object.keys(state.quizScores).length
        const quizProgress = (quizCount / 4) * 100 * 0.35

        // 2 laboratorios × 50% cada uno
        const labCount = Object.keys(state.labResults).length
        const labProgress = (labCount / 2) * 100 * 0.25

        return Math.round(moduleProgress + quizProgress + labProgress)
      },

      canEarnCertificate: () => {
        const state = get().progress

        // Requisitos: todos los módulos, al menos 70% en todas las evaluaciones, ambos laboratorios
        const allModulesCompleted = state.completedModules.length >= 9
        const allQuizzesPassed = Object.values(state.quizScores).every((score) => score >= 70)
        const allLabsCompleted = Object.keys(state.labResults).length >= 2
        const hasEnoughQuizzes = Object.keys(state.quizScores).length >= 4

        return allModulesCompleted && allQuizzesPassed && allLabsCompleted && hasEnoughQuizzes
      },

      resetProgress: () => {
        set({ progress: initialProgress })
      },
    }),
    {
      name: "uabc-phishing-progress",
    },
  ),
)
