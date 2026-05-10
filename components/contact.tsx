"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    title: "Мекенжай",
    details: "Алматы қ., Абай даңғылы, 52",
  },
  {
    icon: Phone,
    title: "Телефон",
    details: "+7 (777) 123-45-67",
  },
  {
    icon: Mail,
    title: "Email",
    details: "info@bilim-ortalygy.kz",
  },
  {
    icon: Clock,
    title: "Жұмыс уақыты",
    details: "Дс-Сб: 09:00 - 20:00",
  },
]

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("[v0] Form submitted:", formData)
    alert("Өтінішіңіз қабылданды! Біз сізге жақын арада хабарласамыз.")
    setFormData({ name: "", phone: "", message: "" })
  }

  return (
    <section id="contact" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Бізбен байланысыңыз
          </h2>
          <p className="text-lg text-muted-foreground">
            Сұрақтарыңыз бар ма? Бізге хабарласыңыз немесе тегін кеңес алу үшін өтініш қалдырыңыз.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {contactInfo.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <item.icon className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.details}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Map placeholder */}
            <div className="aspect-video rounded-xl bg-muted flex items-center justify-center border border-border">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground">Карта көрінісі</p>
              </div>
            </div>
          </div>
          
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="font-serif text-2xl">Тегін кеңес алу</CardTitle>
              <CardDescription>
                Өтініш қалдырыңыз, біз сізге 15 минут ішінде хабарласамыз
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Аты-жөніңіз
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Аты-жөніңізді енгізіңіз"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Телефон нөміріңіз
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+7 (___) ___-__-__"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Хабарлама (міндетті емес)
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Қосымша ақпарат немесе сұрақтарыңыз"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full">
                  <Send className="mr-2 h-5 w-5" />
                  Өтініш жіберу
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
