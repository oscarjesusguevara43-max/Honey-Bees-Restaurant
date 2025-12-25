import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Maximize2 } from "lucide-react";
import interiorImage from "@assets/generated_images/elegant_restaurant_interior.png";
import dessertImage from "@assets/generated_images/gourmet_dessert_with_honey.png";
import heroImage from "@assets/generated_images/signature_honey_glazed_dish_for_hero_section.png";
import chefImage from "@assets/generated_images/professional_chef_portrait.png";

// Placeholder images for variety using same assets but different crops/context conceptually
const galleryImages = [
  { src: heroImage, alt: "Plato Signature", span: "md:col-span-2 md:row-span-2" },
  { src: interiorImage, alt: "Interior Restaurante", span: "md:col-span-1 md:row-span-1" },
  { src: dessertImage, alt: "Postre Gourmet", span: "md:col-span-1 md:row-span-1" },
  { src: chefImage, alt: "Nuestro Equipo", span: "md:col-span-1 md:row-span-2" },
  { src: interiorImage, alt: "Ambiente", span: "md:col-span-1 md:row-span-1" },
  { src: dessertImage, alt: "Detalles", span: "md:col-span-1 md:row-span-1" },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-primary font-medium tracking-wide mb-2 uppercase text-sm">Galería</h2>
          <h3 className="text-4xl font-serif font-bold text-foreground">Un Vistazo a Honey Bees</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px]">
          {galleryImages.map((img, idx) => (
            <div
              key={idx}
              className={`relative group overflow-hidden rounded-lg cursor-pointer ${img.span}`}
              onClick={() => setSelectedImage(img.src)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <Maximize2 className="text-white" size={32} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl bg-transparent border-none shadow-none p-0 text-white">
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Gallery Preview"
              className="w-full h-auto rounded-lg shadow-2xl"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
