import { CheckCircle2, Target, Heart, Lightbulb } from "lucide-react"

const features = [
  {
    icon: Target,
    title: "Жеке тәсіл",
    description: "Әр оқушының қабілеті мен деңгейіне сай жеке бағдарлама құрастырамыз.",
  },
  {
    icon: Heart,
    title: "Қамқорлық",
    description: "Балаларға достық және жылы ортада білім беруге ұмтыламыз.",
  },
  {
    icon: Lightbulb,
    title: "Заманауи әдістер",
    description: "Интерактивті сабақтар, ойын элементтері және цифрлық технологиялар.",
  },
]

const achievements = [
  "ҰБТ бойынша 95%+ балл алған 200+ түлек",
  "Республикалық олимпиада жүлдегерлері",
  "Шетелдік ЖОО-ға түскен оқушылар",
  "10 жылдан астам сенімді тәжірибе",
]

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Неліктен бізді таңдайды?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Білім Орталығы — бұл тек сабақтар емес, бұл балаңыздың болашағына инвестиция. 
              Біз әр оқушының әлеуетін ашуға және мақсатына жетуге көмектесеміз.
            </p>
            
            <div className="space-y-6 mb-8">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-card rounded-2xl p-8 border border-border">
            <h3 className="font-serif text-2xl font-bold text-foreground mb-6">
              Біздің жетістіктеріміз
            </h3>
            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-foreground">{achievement}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-8 pt-8 border-t border-border">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-foreground">15+</p>
                  <p className="text-sm text-muted-foreground">Тәжірибелі ұстаз</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-foreground">5</p>
                  <p className="text-sm text-muted-foreground">Заманауи сынып</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
