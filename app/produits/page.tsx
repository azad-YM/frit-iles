"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, MapPin, Award, Truck } from "lucide-react"
import { useRouter } from "next/navigation"

export default function ProduitsPage() {
  const router = useRouter()

  const handleOrder = (productType: "B2C" | "B2B") => {
    router.push(`/commander?type=${productType}`)
  }

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-background to-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-secondary text-secondary-foreground">
              <Leaf className="w-4 h-4 mr-2" />
              Produits Biologiques
            </Badge>

            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Nos Produits</h1>

            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Découvrez notre gamme de frites locales et naturelles, disponibles en deux formats pour répondre à tous
              vos besoins, des particuliers aux professionnels.
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <ProductCard
              title="Frites Locales Naturelles - 1kg"
              weight="1kg"
              price="15€"
              image="/images/frites-package-1kg.png"
              target="B2C"
              description="Format familial parfait pour les particuliers. Sachet pratique et refermable qui préserve toute la fraîcheur et la saveur de nos frites biologiques."
              onOrder={() => handleOrder("B2C")}
            />

            <ProductCard
              title="Frites Locales Naturelles - 5kg"
              weight="5kg"
              price="65€"
              image="/images/frites-package-5kg.png"
              target="B2B"
              description="Format professionnel idéal pour hôtels, restaurants et organisations. Solution économique pour un usage intensif avec la même qualité premium."
              onOrder={() => handleOrder("B2B")}
            />
          </div>
        </div>
      </section>

      {/* Product Details Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12 text-balance">
              Pourquoi choisir Frites-Îles ?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="border-0 shadow-none bg-transparent">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Origine Locale</h3>
                      <p className="text-muted-foreground text-pretty">
                        Cultivées et transformées aux Comores, nos frites soutiennent l'économie locale tout en
                        garantissant une traçabilité complète de la production.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-none bg-transparent">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Leaf className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">100% Naturel</h3>
                      <p className="text-muted-foreground text-pretty">
                        Aucun pesticide, aucun produit chimique. Nos pommes de terre sont cultivées selon les principes
                        de l'agriculture biologique pour préserver leur authenticité.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-none bg-transparent">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Qualité Premium</h3>
                      <p className="text-muted-foreground text-pretty">
                        Sélection rigoureuse des meilleures pommes de terre et processus de transformation artisanal
                        pour obtenir des frites croustillantes et savoureuses.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-none bg-transparent">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Truck className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Livraison Fraîcheur</h3>
                      <p className="text-muted-foreground text-pretty">
                        Service de livraison rapide et soigné pour maintenir la qualité de nos produits jusqu'à votre
                        porte, partout aux Comores.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Nutritional Info Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12 text-balance">
              Informations Nutritionnelles
            </h2>

            <Card className="border-secondary/20">
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                  <div>
                    <div className="text-3xl font-bold text-primary mb-2">0</div>
                    <div className="text-sm text-muted-foreground">Additifs artificiels</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-secondary mb-2">100%</div>
                    <div className="text-sm text-muted-foreground">Ingrédients naturels</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-accent mb-2">Local</div>
                    <div className="text-sm text-muted-foreground">Production comorienne</div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-muted/30 rounded-lg">
                  <h3 className="font-semibold mb-4 text-center">Valeurs pour 100g</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="text-center">
                      <div className="font-medium">Énergie</div>
                      <div className="text-muted-foreground">365 kcal</div>
                    </div>
                    <div className="text-center">
                      <div className="font-medium">Glucides</div>
                      <div className="text-muted-foreground">63g</div>
                    </div>
                    <div className="text-center">
                      <div className="font-medium">Protéines</div>
                      <div className="text-muted-foreground">4g</div>
                    </div>
                    <div className="text-center">
                      <div className="font-medium">Fibres</div>
                      <div className="text-muted-foreground">3g</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
