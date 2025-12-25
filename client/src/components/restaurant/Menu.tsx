import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Leaf, Flame, WheatOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import dessertImage from "@assets/postre.jpg";
import entradaImage from "@assets/entrada.jpg";
import platoFuerteImage from "@assets/plato_fuerte.jpg";
import bebidaImage from "@assets/bebida.jpg";

type Category = "Entradas" | "Platos Fuertes" | "Postres" | "Bebidas";

const categoryImages: Record<Category, string> = {
  "Entradas": entradaImage,
  "Platos Fuertes": platoFuerteImage,
  "Postres": dessertImage,
  "Bebidas": bebidaImage,
};

const menuItems = {
  "Entradas": [
    { name: "Carpaccio de Remolacha", desc: "Remolachas asadas, queso de cabra, nueces garrapiñadas con miel", price: "$15", tags: ["veg", "gf"] },
    { name: "Mejillones al Vapor", desc: "Vino blanco, ajo, hierbas frescas, servido con pan artesanal", price: "$25", tags: [] },
    { name: "Sopa de Calabaza", desc: "Crema suave de calabaza local, toque de jengibre y semillas tostadas", price: "$15", tags: ["veg", "gf"] },
  ],
  "Platos Fuertes": [
    { name: "Pato Glaseado con Miel", desc: "Pechuga de pato, reducción de miel y balsámico, puré de chirivía", price: "$35", tags: ["gf"] },
    { name: "Salmón del Atlántico", desc: "A la parrilla, salsa de eneldo y limón, espárragos salteados", price: "$35", tags: ["gf"] },
    { name: "Risotto de Hongos Silvestres", desc: "Arroz arborio, mezcla de hongos locales, parmesano reggiano, aceite de trufa", price: "$25", tags: ["veg"] },
    { name: "Filete Mignon", desc: "8oz de res local, mantequilla de hierbas, papas gratinadas", price: "$35", tags: [] },
  ],
  "Postres": [
    { name: "Pastel de Miel Ruso", desc: "Capas finas de galleta de miel y crema agria dulce", price: "$15", tags: ["veg"] },
    { name: "Panna Cotta de Lavanda", desc: "Suave crema italiana infusionada con lavanda, compota de frutos rojos", price: "$15", tags: ["gf"] },
    { name: "Mousse de Chocolate Oscuro", desc: "70% cacao, sal marina, crujiente de avellana", price: "$15", tags: ["veg", "gf"] },
  ],
  "Bebidas": [
    { name: "Honey Old Fashioned", desc: "Bourbon, jarabe de miel, amargo de angostura", price: "$15", tags: [] },
    { name: "Limonada de Jengibre y Miel", desc: "Refrescante, hecha en casa", price: "$15", tags: ["veg"] },
    { name: "Vino Blanco Local", desc: "Selección de viñedos de Nueva Escocia (Copa)", price: "$15", tags: [] },
  ]
};

const TagIcon = ({ type }: { type: string }) => {
  if (type === "veg") return <span title="Vegetariano"><Leaf size={16} className="text-green-600" /></span>;
  if (type === "hot") return <span title="Picante"><Flame size={16} className="text-red-500" /></span>;
  if (type === "gf") return <span title="Sin Gluten"><WheatOff size={16} className="text-amber-600" /></span>;
  return null;
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<Category>("Platos Fuertes");

  return (
    <section id="menu" className="py-20 bg-secondary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-primary font-medium tracking-wide mb-2 uppercase text-sm">Nuestro Menú</h2>
          <h3 className="text-4xl font-serif font-bold text-foreground mb-4">Experiencias Gastronómicas</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ingredientes frescos de temporada preparados con maestría. Cada plato es una celebración de los sabores locales.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.keys(menuItems).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as Category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-white text-muted-foreground hover:bg-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Menu List */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid gap-6"
              >
                {menuItems[activeCategory].map((item, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-lg font-bold text-foreground font-serif">{item.name}</h4>
                        <div className="flex gap-1">
                          {item.tags.map(tag => <TagIcon key={tag} type={tag} />)}
                        </div>
                      </div>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </div>
                    <span className="text-xl font-bold text-primary">{item.price}</span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
            
            <div className="mt-8 text-center lg:text-left">
              <Button variant="outline" className="gap-2">
                <Download size={16} /> Descargar Menú Completo (PDF)
              </Button>
            </div>
          </div>

          {/* Featured Dish */}
          <div className="hidden lg:block">
            <div className="sticky top-24 bg-white p-6 rounded-xl shadow-lg border border-primary/10">
              <h4 className="font-serif text-xl font-bold mb-4 text-center">Recomendación del Chef</h4>
              <div className="relative aspect-square overflow-hidden rounded-lg mb-4">
                <img 
                  src={categoryImages[activeCategory]} 
                  alt={activeCategory} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">Destacado</Badge>
              </div>
              <h5 className="font-bold text-lg mb-1">{activeCategory === "Postres" ? "Pastel de Miel Ruso" : `Especialidad: ${activeCategory}`}</h5>
              <p className="text-muted-foreground text-sm mb-4">
                {activeCategory === "Postres" 
                  ? "Nuestra especialidad de la casa. Diez capas finas de galleta infusionada con miel local, intercaladas con una crema suave y ligera."
                  : "Preparado con los ingredientes más frescos del día siguiendo la receta tradicional de Honey Bees."}
              </p>
              <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                Ordenar Ahora
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
