import chefImage from "@assets/generated_images/professional_chef_portrait.png";
import { Award, Clock, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const stats = [
    { icon: Clock, value: "15+", label: "Años de Experiencia" },
    { icon: Award, value: "12", label: "Premios Culinarios" },
    { icon: Users, value: "50k+", label: "Clientes Felices" },
  ];

  return (
    <section id="about" className="py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-medium tracking-wide mb-2 uppercase text-sm">Nuestra Historia</h2>
            <h3 className="text-4xl font-serif font-bold text-foreground mb-6">
              Pasión por la cocina, <br /> amor por lo local
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Fundado en 2010, Honey Bees Restaurant nació del sueño de combinar la riqueza de los ingredientes locales de Nueva Escocia con técnicas culinarias refinadas. Nuestro nombre rinde homenaje a la dulzura natural y al trabajo duro, valores que impregnan cada aspecto de nuestro servicio.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Creemos que la comida es más que sustento; es una forma de conectar con la tierra y entre nosotros. Cada plato cuenta una historia de productores locales, pescadores de la costa y la rica herencia culinaria de nuestra región, todo elevado con nuestro toque signature de miel dorada.
            </p>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-2 text-primary">
                    <stat.icon size={28} />
                  </div>
                  <div className="font-bold text-2xl text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg">Chef Alexander Honeycomb</span>
                <span className="text-muted-foreground text-sm">Chef Ejecutivo & Fundador</span>
              </div>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary/10 -translate-x-4 translate-y-4 rounded-lg -z-10" />
            <img
              src={chefImage}
              alt="Chef Alexander"
              className="w-full h-[500px] object-cover rounded-lg shadow-xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
