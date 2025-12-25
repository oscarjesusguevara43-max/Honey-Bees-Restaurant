import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const reviews = [
  {
    name: "María González",
    review: "Absolutamente delicioso. El pato glaseado es de otro mundo y el ambiente es perfecto para una cena romántica.",
    rating: 5,
  },
  {
    name: "James Wilson",
    review: "El mejor restaurante en Yarmouth. Servicio impecable y los ingredientes se sienten muy frescos. Volveré pronto.",
    rating: 5,
  },
  {
    name: "Sophie Tremblay",
    review: "Me encantó la opción de menú vegetariano. El risotto estaba cremoso y lleno de sabor. Muy recomendado.",
    rating: 4,
  },
  {
    name: "Robert MacNeil",
    review: "Una joya escondida. Los postres con miel son obligatorios. Gran selección de vinos locales.",
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-primary font-medium tracking-wide mb-2 uppercase text-sm">Testimoniales</h2>
          <h3 className="text-4xl font-serif font-bold text-foreground mb-6">Lo que dicen nuestros clientes</h3>
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="flex text-yellow-500">
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} className="text-yellow-500" />
            </div>
            <span className="font-bold text-foreground">4.8/5 en Google Reviews</span>
          </div>
        </div>

        <Carousel className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {reviews.map((item, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 p-2">
                <Card className="h-full border-none shadow-md bg-secondary/5 hover:bg-secondary/10 transition-colors">
                  <CardContent className="flex flex-col items-center text-center p-6 h-full justify-between">
                    <div className="mb-4">
                      <div className="flex justify-center text-primary mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={16} fill={i < item.rating ? "currentColor" : "none"} className={i < item.rating ? "" : "text-gray-300"} />
                        ))}
                      </div>
                      <p className="text-muted-foreground text-sm italic">"{item.review}"</p>
                    </div>
                    <div>
                      <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold mx-auto mb-2">
                        {item.name.charAt(0)}
                      </div>
                      <h4 className="font-bold text-foreground text-sm">{item.name}</h4>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>

        <div className="text-center mt-8">
          <a href="#" className="text-primary hover:underline font-medium">Déjanos tu reseña en Google</a>
        </div>
      </div>
    </section>
  );
}
