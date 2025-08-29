"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, Users, Home } from "lucide-react"

interface ProductCardProps {
  title: string
  weight: string
  price: string
  image: string
  target: "B2C" | "B2B"
  description: string
  onOrder: () => void
}

export function ProductCard({ title, weight, price, image, target, description, onOrder }: ProductCardProps) {
  return (
    <Card onClick={onOrder} className="overflow-hidden hover:shadow-lg cursor-pointer transition-shadow">
      <CardHeader className="p-0">
        <div className="relative h-64 w-full">
          <Image src={image || "/placeholder.svg"} alt={title} fill className="object-contain transform scale-140" />
          <div className="absolute top-4 left-4">
            <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
              <Leaf className="w-3 h-3 mr-1" />
              BIO
            </Badge>
          </div>
          <div className="absolute top-4 right-4">
            <Badge variant="outline" className="bg-card/90">
              {target === "B2C" ? (
                <>
                  <Home className="w-3 h-3 mr-1" />
                  Particuliers
                </>
              ) : (
                <>
                  <Users className="w-3 h-3 mr-1" />
                  Professionnels
                </>
              )}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        <CardTitle className="text-xl mb-2 text-balance">{title}</CardTitle>
        <p className="text-muted-foreground mb-4 text-pretty">{description}</p>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-primary">{price}</span>
            <span className="text-muted-foreground ml-1">/ {weight}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        
      </CardFooter>
    </Card>
  )
}
