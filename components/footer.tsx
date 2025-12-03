import Link from "next/link"
import { Shield, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Shield className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-none">Antiphishing</span>
                <span className="text-xs text-muted-foreground">UABC</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Centro de capacitación en ciberseguridad para la comunidad UABC
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Enlaces Rápidos</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/modulos" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Módulos de Aprendizaje
                </Link>
              </li>
              <li>
                <Link
                  href="/evaluaciones"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Evaluaciones
                </Link>
              </li>
              <li>
                <Link
                  href="/laboratorio"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Laboratorio Interactivo
                </Link>
              </li>
              <li>
                <Link href="/progreso" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Mi Progreso
                </Link>
              </li>
            </ul>
          </div>

          {/* Recursos */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Recursos</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  href="/buenas-practicas"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Buenas Prácticas
                </Link>
              </li>
              <li>
                <Link href="/reportar" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Reportar Phishing
                </Link>
              </li>
              <li>
                <Link href="/ayuda" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Centro de Ayuda
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Contacto</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>ciberseguridad@uabc.edu.mx</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>+52 (686) 841-8100</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <span className="leading-relaxed">Universidad Autónoma de Baja California</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Universidad Autónoma de Baja California. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
