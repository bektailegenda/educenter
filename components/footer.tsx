import Link from "next/link"
import { GraduationCap } from "lucide-react"

const footerLinks = {
  courses: [
    { name: "Математика", href: "#" },
    { name: "Ағылшын тілі", href: "#" },
    { name: "Физика", href: "#" },
    { name: "Бағдарламалау", href: "#" },
  ],
  company: [
    { name: "Біз туралы", href: "#about" },
    { name: "Ұстаздар", href: "#teachers" },
    { name: "Пікірлер", href: "#" },
    { name: "Блог", href: "#" },
  ],
  legal: [
    { name: "Құпиялылық саясаты", href: "#" },
    { name: "Қолдану шарттары", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary-foreground/20">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="font-serif text-xl font-semibold">
                Білім Орталығы
              </span>
            </Link>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Сапалы білім — жарқын болашақтың кілті. Біз балаларыңыздың әлеуетін ашуға көмектесеміз.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Курстар</h3>
            <ul className="space-y-3">
              {footerLinks.courses.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-primary-foreground/80 hover:text-primary-foreground text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Компания</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-primary-foreground/80 hover:text-primary-foreground text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Құқықтық ақпарат</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-primary-foreground/80 hover:text-primary-foreground text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <p className="text-center text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} Білім Орталығы. Барлық құқықтар қорғалған.
          </p>
        </div>
      </div>
    </footer>
  )
}
