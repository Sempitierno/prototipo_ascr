import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Heart, Users, Clock, Shield } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary font-serif">Fundación Apoyo</span>
          </div>
          <div className="flex gap-3">
            <Button asChild variant="outline">
              <Link href="/auth/login">Iniciar Sesión</Link>
            </Button>
            <Button asChild className="bg-primary hover:bg-primary/90 text-white">
              <Link href="/registro-aportador">Convertirme en Aportador</Link>
            </Button>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-5xl font-bold text-balance text-primary mb-6 font-serif">
            Cuidando a Nuestros Mayores con Amor y Dedicación
          </h1>
          <p className="text-xl text-pretty text-muted-foreground mb-8 leading-relaxed">
            Desde 1995, brindamos cuidados médicos, residencia y atención integral a personas de la tercera edad que
            merecen vivir con dignidad.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white">
              <Link href="/registro-aportador">Hacer una Donación</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 bg-transparent"
            >
              <Link href="/auth/login">Acceso Personal</Link>
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="bg-card p-6 rounded-lg shadow-sm border border-border">
            <Heart className="h-12 w-12 text-secondary mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-foreground">Atención Integral</h3>
            <p className="text-muted-foreground">
              Alimentación, residencia, cuidados médicos y medicamentos incluidos.
            </p>
          </div>
          <div className="bg-card p-6 rounded-lg shadow-sm border border-border">
            <Users className="h-12 w-12 text-secondary mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-foreground">Personal Calificado</h3>
            <p className="text-muted-foreground">Enfermeras, paramédicos y personal de apoyo disponibles 24/7.</p>
          </div>
          <div className="bg-card p-6 rounded-lg shadow-sm border border-border">
            <Clock className="h-12 w-12 text-secondary mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-foreground">Más de 30 Años</h3>
            <p className="text-muted-foreground">De experiencia brindando cuidados a la tercera edad.</p>
          </div>
          <div className="bg-card p-6 rounded-lg shadow-sm border border-border">
            <Shield className="h-12 w-12 text-secondary mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-foreground">Autorizada MINSAL</h3>
            <p className="text-muted-foreground">Casa de reposo autorizada por el Ministerio de Salud.</p>
          </div>
        </div>

        <div className="bg-primary text-white rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4 font-serif">¿Cómo Puedes Ayudar?</h2>
          <p className="text-xl mb-6 text-balance mx-auto max-w-2xl leading-relaxed">
            Tu aporte mensual nos ayuda a mantener y mejorar la calidad de vida de nuestros residentes. Cada donación
            cuenta.
          </p>
          <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
            <Link href="/registro-aportador">Crear Mandato de Aporte Mensual</Link>
          </Button>
        </div>
      </main>

      <footer className="border-t border-border bg-muted mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-muted-foreground">
          <p>© 2025 Fundación Apoyo. Organización sin fines de lucro.</p>
          <p className="text-sm mt-2">Brindando cuidados con amor desde 1995.</p>
        </div>
      </footer>
    </div>
  )
}
