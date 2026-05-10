import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Courses } from "@/components/courses"
import { About } from "@/components/about"
import { Teachers } from "@/components/teachers"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Courses />
      <About />
      <Teachers />
      <Contact />
      <Footer />
    </main>
  )
}
