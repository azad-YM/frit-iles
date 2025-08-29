"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Users, Home, Package, CreditCard, Truck, CheckCircle } from "lucide-react"

export default function CommanderPage() {
  const searchParams = useSearchParams()
  const [currentStep, setCurrentStep] = useState(1)
  const [clientType, setClientType] = useState<"B2C" | "B2B" | "">("")
  const [quantity, setQuantity] = useState(1)
  const [paymentMethod, setPaymentMethod] = useState("")
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    telephone: "",
    adresse: "",
    ville: "",
    codePostal: "",
    notes: "",
  })

  useEffect(() => {
    const type = searchParams.get("type")
    if (type === "B2C" || type === "B2B") {
      setClientType(type)
      setCurrentStep(2)
    }
  }, [searchParams])

  const productInfo = {
    B2C: { name: "Frits Locales Naturelles - 1kg", price: 15, weight: "1kg", target: "Particuliers" },
    B2B: { name: "Frits Locales Naturelles - 5kg", price: 65, weight: "5kg", target: "Professionnels" },
  }

  const currentProduct = clientType ? productInfo[clientType] : null
  const totalPrice = currentProduct ? currentProduct.price * quantity : 0

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    // Ici, vous pourriez intégrer avec un système de paiement ou envoyer les données à votre backend
    alert("Commande confirmée ! Nous vous contacterons bientôt pour finaliser votre commande.")
  }

  const isStepComplete = (step: number) => {
    switch (step) {
      case 1:
        return clientType !== ""
      case 2:
        return quantity > 0
      case 3:
        return paymentMethod !== ""
      case 4:
        return formData.nom && formData.email && formData.telephone && formData.adresse
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Passer une commande</h1>
            <p className="text-muted-foreground">Suivez ces étapes simples pour commander vos frites</p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8 overflow-x-auto">
            <div className="flex items-center space-x-4 min-w-max">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                      currentStep === step
                        ? "bg-primary text-primary-foreground"
                        : isStepComplete(step)
                          ? "bg-secondary text-secondary-foreground"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {isStepComplete(step) && currentStep > step ? <CheckCircle className="w-5 h-5" /> : step}
                  </div>
                  {step < 4 && (
                    <div className={`w-12 h-0.5 mx-2 ${isStepComplete(step) ? "bg-secondary" : "bg-muted"}`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2">
              {/* Étape 1: Type de client */}
              {currentStep === 1 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Users className="w-5 h-5 mr-2" />
                      Étape 1: Choisir le type de client
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <RadioGroup value={clientType} onValueChange={(value) => setClientType(value as "B2C" | "B2B")}>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
                          <RadioGroupItem value="B2C" id="B2C" />
                          <Label htmlFor="B2C" className="flex-1 cursor-pointer">
                            <div className="flex items-center">
                              <Home className="w-5 h-5 mr-3 text-primary" />
                              <div>
                                <div className="font-medium">Consommateur particulier</div>
                                <div className="text-sm text-muted-foreground">Pour usage personnel et familial</div>
                              </div>
                            </div>
                          </Label>
                        </div>

                        <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
                          <RadioGroupItem value="B2B" id="B2B" />
                          <Label htmlFor="B2B" className="flex-1 cursor-pointer">
                            <div className="flex items-center">
                              <Users className="w-5 h-5 mr-3 text-secondary" />
                              <div>
                                <div className="font-medium">Organisation (hôtel, restaurant, etc.)</div>
                                <div className="text-sm text-muted-foreground">Pour usage professionnel</div>
                              </div>
                            </div>
                          </Label>
                        </div>
                      </div>
                    </RadioGroup>

                    <div className="mt-6">
                      <Button onClick={() => setCurrentStep(2)} disabled={!clientType} className="w-full">
                        Continuer
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Étape 2: Quantité */}
              {currentStep === 2 && currentProduct && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Package className="w-5 h-5 mr-2" />
                      Étape 2: Choisir la quantité
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-6">
                      <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/20">
                        <div>
                          <h3 className="font-medium">{currentProduct.name}</h3>
                          <Badge variant="outline" className="mt-1">
                            {clientType === "B2C" ? (
                              <>
                                <Home className="w-3 h-3 mr-1" />
                                {currentProduct.target}
                              </>
                            ) : (
                              <>
                                <Users className="w-3 h-3 mr-1" />
                                {currentProduct.target}
                              </>
                            )}
                          </Badge>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">{currentProduct.price}€</div>
                          <div className="text-sm text-muted-foreground">par {currentProduct.weight}</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <Label htmlFor="quantity">Quantité</Label>
                      <div className="flex items-center space-x-4">
                        <Button variant="outline" size="sm" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                          -
                        </Button>
                        <Input
                          id="quantity"
                          type="number"
                          value={quantity}
                          onChange={(e) => setQuantity(Math.max(1, Number.parseInt(e.target.value) || 1))}
                          className="w-20 text-center"
                          min="1"
                        />
                        <Button variant="outline" size="sm" onClick={() => setQuantity(quantity + 1)}>
                          +
                        </Button>
                      </div>
                    </div>

                    <div className="flex space-x-4 mt-6">
                      <Button variant="outline" onClick={() => setCurrentStep(1)} className="flex-1">
                        Retour
                      </Button>
                      <Button onClick={() => setCurrentStep(3)} className="flex-1">
                        Continuer
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Étape 3: Mode de paiement */}
              {currentStep === 3 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <CreditCard className="w-5 h-5 mr-2" />
                      Étape 3: Mode de paiement
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
                          <RadioGroupItem value="mobile" id="mobile" />
                          <Label htmlFor="mobile" className="flex-1 cursor-pointer">
                            <div className="font-medium">Paiement mobile</div>
                            <div className="text-sm text-muted-foreground">Mvola</div>
                          </Label>
                        </div>

                        <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
                          <RadioGroupItem value="cash" id="cash" />
                          <Label htmlFor="cash" className="flex-1 cursor-pointer">
                            <div className="font-medium">Espèces à la livraison</div>
                            <div className="text-sm text-muted-foreground">
                              Paiement en espèces lors de la réception
                            </div>
                          </Label>
                        </div>
                      </div>
                    </RadioGroup>

                    <div className="flex space-x-4 mt-6">
                      <Button variant="outline" onClick={() => setCurrentStep(2)} className="flex-1">
                        Retour
                      </Button>
                      <Button onClick={() => setCurrentStep(4)} disabled={!paymentMethod} className="flex-1">
                        Continuer
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Étape 4: Informations de livraison */}
              {currentStep === 4 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Truck className="w-5 h-5 mr-2" />
                      Étape 4: Informations de livraison
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="nom">Nom complet *</Label>
                        <Input
                          id="nom"
                          value={formData.nom}
                          onChange={(e) => handleInputChange("nom", e.target.value)}
                          placeholder="Votre nom complet"
                        />
                      </div>

                      <div>
                        <Label htmlFor="telephone">Téléphone *</Label>
                        <Input
                          id="telephone"
                          value={formData.telephone}
                          onChange={(e) => handleInputChange("telephone", e.target.value)}
                          placeholder="+269 XX XX XX XX"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="votre@email.com"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <Label htmlFor="adresse">Adresse de livraison *</Label>
                        <Input
                          id="adresse"
                          value={formData.adresse}
                          onChange={(e) => handleInputChange("adresse", e.target.value)}
                          placeholder="Votre adresse complète"
                        />
                      </div>

                      <div>
                        <Label htmlFor="ville">Ville *</Label>
                        <Input
                          id="ville"
                          value={formData.ville}
                          onChange={(e) => handleInputChange("ville", e.target.value)}
                          placeholder="Moroni, Mutsamudu, etc."
                        />
                      </div>

                      <div>
                        <Label htmlFor="codePostal">Code postal</Label>
                        <Input
                          id="codePostal"
                          value={formData.codePostal}
                          onChange={(e) => handleInputChange("codePostal", e.target.value)}
                          placeholder="Code postal"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <Label htmlFor="notes">Notes (optionnel)</Label>
                        <Textarea
                          id="notes"
                          value={formData.notes}
                          onChange={(e) => handleInputChange("notes", e.target.value)}
                          placeholder="Instructions spéciales pour la livraison..."
                          rows={3}
                        />
                      </div>
                    </div>

                    <div className="flex space-x-4 mt-6">
                      <Button variant="outline" onClick={() => setCurrentStep(3)} className="flex-1">
                        Retour
                      </Button>
                      <Button
                        onClick={handleSubmit}
                        disabled={!isStepComplete(4)}
                        className="flex-1 bg-primary hover:bg-primary/90"
                      >
                        Confirmer la commande
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Récapitulatif</CardTitle>
                </CardHeader>
                <CardContent>
                  {currentProduct && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-medium">{currentProduct.name}</h3>
                        <Badge variant="outline" className="mt-1">
                          {clientType === "B2C" ? (
                            <>
                              <Home className="w-3 h-3 mr-1" />
                              {currentProduct.target}
                            </>
                          ) : (
                            <>
                              <Users className="w-3 h-3 mr-1" />
                              {currentProduct.target}
                            </>
                          )}
                        </Badge>
                      </div>

                      <Separator />

                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Prix unitaire:</span>
                          <span>{currentProduct.price}€</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Quantité:</span>
                          <span>{quantity}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Livraison:</span>
                          <span className="text-secondary">Gratuite</span>
                        </div>
                      </div>

                      <Separator />

                      <div className="flex justify-between text-lg font-bold">
                        <span>Total:</span>
                        <span className="text-primary">{totalPrice}€</span>
                      </div>

                      {paymentMethod && (
                        <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                          <div className="text-sm font-medium">Mode de paiement:</div>
                          <div className="text-sm text-muted-foreground">
                            {paymentMethod === "mobile" && "Paiement mobile"}
                            {paymentMethod === "cash" && "Espèces à la livraison"}
                            {paymentMethod === "bank" && "Virement bancaire"}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
