import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Maximize2 } from "lucide-react";
import img1 from "@assets/galeria_1.jpg";
import img2 from "@assets/galeria_2.jpg";
import img3 from "@assets/galeria_3.jpg";
import img4 from "@assets/galeria_4.jpg";
import img5 from "@assets/galeria_5.jpg";
import img6 from "@assets/galeria_6.jpg";
import img7 from "@assets/galeria_7.jpg";
import img8 from "@assets/galeria_8.jpg";
import img9 from "@assets/galeria_9.jpg";
import img10 from "@assets/galeria_10.jpg";
import img11 from "@assets/galeria_11.jpg";
import img12 from "@assets/galeria_12.jpg";
import img13 from "@assets/galeria_13.jpg";
import img14 from "@assets/galeria_14.jpg";
import img15 from "@assets/galeria_15.jpg";

// Placeholder images for variety using same assets but different crops/context conceptually
const galleryImages = [
  { src: img1, alt: "Delicias Honey Bees", span: "md:col-span-2 md:row-span-2" },
  { src: img2, alt: "Ambiente acogedor", span: "md:col-span-1 md:row-span-1" },
  { src: img3, alt: "Nuestros platos", span: "md:col-span-1 md:row-span-1" },
  { src: img4, alt: "Experiencia culinaria", span: "md:col-span-1 md:row-span-2" },
  { src: img5, alt: "Sabores locales", span: "md:col-span-1 md:row-span-1" },
  { src: img6, alt: "Arte en el plato", span: "md:col-span-1 md:row-span-1" },
  { src: img7, alt: "Momentos especiales", span: "md:col-span-1 md:row-span-1" },
  { src: img8, alt: "Bebidas artesanales", span: "md:col-span-1 md:row-span-1" },
  { src: img9, alt: "Nuestra cocina", span: "md:col-span-1 md:row-span-1" },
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
