"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen, Users, Award } from "lucide-react"
import { useCallback } from "react"

export function Hero() {
  const scrollToCourses = useCallback(() => {
    const el = document.getElementById("courses")
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [])
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              2024-2025 оқу жылына қабылдау басталды
            </div>
            
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Сапалы білім —{" "}
              <span className="text-accent">жарқын болашақ</span>
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              Біздің оқу орталығы балалар мен ересектерге арналған сапалы білім беру қызметтерін ұсынады. 
              Тәжірибелі ұстаздар, заманауи әдістер және жеке тәсіл.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-base">
                Тегін кеңес алу
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="text-base" onClick={scrollToCourses}>
                Курстарды көру
              </Button>
            </div>
            
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-accent" />
                  <span className="text-2xl font-bold text-foreground">500+</span>
                </div>
                <p className="text-sm text-muted-foreground">Оқушылар</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-accent" />
                  <span className="text-2xl font-bold text-foreground">25+</span>
                </div>
                <p className="text-sm text-muted-foreground">Курстар</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-accent" />
                  <span className="text-2xl font-bold text-foreground">98%</span>
                </div>
                <p className="text-sm text-muted-foreground">Нәтиже</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-muted">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <BookOpen className="h-12 w-12 text-primary" />
                  </div>
                  <p className="font-serif text-2xl font-semibold text-foreground mb-2">
                    Білім — ең үлкен байлық
                  </p>
                  <p className="text-muted-foreground">
                    Абай Құнанбайұлы
                  </p>
                </div>
              </div>
            </div>
            
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-lg border border-border">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Award className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">10+ жыл</p>
                  <p className="text-sm text-muted-foreground">Тәжірибе</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
