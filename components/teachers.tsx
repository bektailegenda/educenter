import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap } from "lucide-react"

const teachers = [
  {
    name: "Айгүл Сәрсенова",
    role: "Математика ұстазы",
    experience: "15 жыл тәжірибе",
    description: "Физика-математика ғылымдарының магистрі. ҰБТ эксперті.",
  },
  {
    name: "Дәурен Қасымов",
    role: "Ағылшын тілі ұстазы",
    experience: "10 жыл тәжірибе",
    description: "IELTS 8.5 балл. АҚШ-та біліктілігін арттырған.",
  },
  {
    name: "Мадина Әбілқасымова",
    role: "Физика ұстазы",
    experience: "12 жыл тәжірибе",
    description: "Олимпиада жүлдегерлерін дайындаған. PhD ғылыми дәрежесі.",
  },
  {
    name: "Ержан Төлеуов",
    role: "Бағдарламалау ұстазы",
    experience: "8 жыл тәжірибе",
    description: "Google сертификаты. IT компанияларда жұмыс тәжірибесі.",
  },
]

export function Teachers() {
  return (
    <section id="teachers" className="py-24 lg:py-32 bg-muted/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Біздің ұстаздар
          </h2>
          <p className="text-lg text-muted-foreground">
            Тәжірибелі және білікті мамандар командасы
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teachers.map((teacher) => (
            <Card key={teacher.name} className="group hover:shadow-lg transition-shadow duration-300 bg-card">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <GraduationCap className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-1">
                    {teacher.name}
                  </h3>
                  <p className="text-accent font-medium text-sm mb-1">{teacher.role}</p>
                  <p className="text-xs text-muted-foreground mb-3">{teacher.experience}</p>
                  <p className="text-sm text-muted-foreground">{teacher.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
