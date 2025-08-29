"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, Truck, Award } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const router = useRouter()

  const handleOrder = (productType: "B2C" | "B2B") => {
    router.push(`/commander?type=${productType}`)
  }

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background to-muted py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-secondary text-secondary-foreground">
              <Leaf className="w-4 h-4 mr-2" />
              100% Naturelle & Local
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">Frit'Îles</h1>

            <p className="text-xl md:text-2xl text-primary font-semibold mb-4 text-balance">
              Locales, Naturelles, Délicieuses
            </p>

            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
              Découvrez nos frites authentiques des Comores, cultivées avec passion et transformées selon les meilleures
              pratiques biologiques pour préserver toute leur saveur naturelle.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="frites" className="rounded-2xl" size="lg">
                <Link href="/commander">Passer une commande</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-2xl bg-transparent">
                <Link href="/produits">Découvrir nos produits</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center border-0 shadow-none bg-transparent">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">100% Naturel</h3>
                <p className="text-muted-foreground text-pretty">
                  Cultivées sans pesticides ni produits chimiques, nos frites préservent toute leur authenticité
                  naturelle.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-none bg-transparent">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Production Locale</h3>
                <p className="text-muted-foreground text-pretty">
                  Fièrement produites aux Comores, nos frites soutiennent l'économie locale et garantissent la
                  fraîcheur.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-none bg-transparent">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Livraison Rapide</h3>
                <p className="text-muted-foreground text-pretty">
                  Service de livraison efficace pour particuliers et professionnels partout aux Comores.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Nos Produits</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Choisissez le format qui vous convient : sachets de 1kg pour les particuliers ou sacs de 5kg pour les
              professionnels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <ProductCard
              title="Frites Locales Naturelles"
              weight="1kg"
              price="15€"
              image="/images/frites-package-1kg.png"
              target="B2C"
              description="Parfait pour les familles et particuliers. Sachet pratique et refermable pour conserver toute la fraîcheur."
              onOrder={() => handleOrder("B2C")}
            />

            <ProductCard
              title="Frites Locales Naturelles"
              weight="5kg"
              price="65€"
              image="/images/frites-package-5kg.png"
              target="B2B"
              description="Idéal pour hôtels, restaurants et organisations. Format économique pour usage professionnel."
              onOrder={() => handleOrder("B2B")}
            />
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="frites" className="rounded-2xl" size="lg">
              <Link href="/commander">Commander maintenant</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary/5">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto text-center border-secondary/20">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold text-foreground mb-4 text-balance">
                Prêt à découvrir nos frites authentiques ?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 text-pretty">
                Rejoignez les nombreux clients qui ont déjà adopté nos frites locales et naturelles. Commandez dès
                maintenant et savourez la différence.
              </p>
              <Button asChild variant="frites" className="rounded-2xl" size="lg">
                <Link href="/commander">Passer ma première commande</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
