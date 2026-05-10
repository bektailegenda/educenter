import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calculator, Languages, FlaskConical, Globe, Code, Palette, ArrowRight } from "lucide-react"

const courses = [
  {
    icon: Calculator,
    title: "Математика",
    description: "Алгебра, геометрия, математикалық талдау. ҰБТ және олимпиадаға дайындық.",
    level: "1-11 сынып",
    price: "15 000 ₸/ай",
  },
  {
    icon: Languages,
    title: "Ағылшын тілі",
    description: "Сөйлеу, грамматика, IELTS/TOEFL дайындық. Native speaker-лермен сабақ.",
    level: "Барлық деңгей",
    price: "20 000 ₸/ай",
  },
  {
    icon: FlaskConical,
    title: "Физика және Химия",
    description: "Теория мен практика. Лабораториялық жұмыстар және тәжірибелер.",
    level: "7-11 сынып",
    price: "18 000 ₸/ай",
  },
  {
    icon: Globe,
    title: "Қазақ тілі",
    description: "Грамматика, сөйлеу дағдылары, әдебиет. ҰБТ-ға дайындық.",
    level: "1-11 сынып",
    price: "12 000 ₸/ай",
  },
  {
    icon: Code,
    title: "Бағдарламалау",
    description: "Python, JavaScript, веб-әзірлеу. Жобалық оқыту әдісі.",
    level: "12+ жас",
    price: "25 000 ₸/ай",
  },
  {
    icon: Palette,
    title: "Сурет және дизайн",
    description: "Академиялық сурет, графикалық дизайн, цифрлық өнер.",
    level: "6+ жас",
    price: "15 000 ₸/ай",
  },
]

export function Courses() {
  return (
    <section id="courses" className="py-24 lg:py-32 bg-muted/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Біздің курстар
          </h2>
          <p className="text-lg text-muted-foreground">
            Әр жас категориясына арналған сапалы білім беру бағдарламалары
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Card key={course.title} className="group hover:shadow-lg transition-shadow duration-300 bg-card">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <course.icon className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="font-serif text-xl">{course.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {course.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm mb-4">
                  <span className="text-muted-foreground">{course.level}</span>
                  <span className="font-semibold text-foreground">{course.price}</span>
                </div>
                <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Толығырақ
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button size="lg" variant="outline">
            Барлық курстарды көру
          </Button>
        </div>
      </div>
    </section>
  )
}
