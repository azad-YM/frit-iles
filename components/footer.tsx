import Link from "next/link"
import { Palmtree, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                <Palmtree className="w-6 h-6 text-secondary-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">Frites-Îles</h3>
                <p className="text-sm text-muted-foreground">Locales & Naturelles</p>
              </div>
            </div>
            <p className="text-muted-foreground mb-4">
              Découvrez nos frites locales et naturelles des Comores, cultivées avec passion et transformées selon les
              meilleures pratiques biologiques.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Navigation</h4>
            <div className="space-y-2">
              <Link href="/" className="block text-muted-foreground hover:text-primary transition-colors">
                Accueil
              </Link>
              <Link href="/produits" className="block text-muted-foreground hover:text-primary transition-colors">
                Nos Produits
              </Link>
              <Link href="/commander" className="block text-muted-foreground hover:text-primary transition-colors">
                Commander
              </Link>
              <Link href="/contact" className="block text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Moroni, Comores</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span className="text-sm">+269 XX XX XX XX</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span className="text-sm">contact@frites-iles.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © 2024 Frites-Îles. Tous droits réservés. Produit en Comores avec amour.
          </p>
        </div>
      </div>
    </footer>
  )
}
