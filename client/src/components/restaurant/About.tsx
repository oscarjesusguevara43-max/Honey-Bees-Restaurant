import chefImage from "@assets/chef_jesus_maria.jpg";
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
              Pasión por la cocina, amor por lo local
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Desde 2010, Honey Bees Restaurant ha sido la expresión viva de un sueño: fusionar la abundancia de los ingredientes locales de Nueva Escocia con la elegancia de la cocina refinada. Nuestro nombre no es casualidad; es un tributo a la dulzura natural y al esfuerzo incansable —valores que nos inspiran en cada plato, cada gesto, cada experiencia.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Para nosotros, la comida va más allá del simple acto de alimentarse. Es un lenguaje universal que nos conecta con la tierra, con nuestras raíces y entre nosotros. Cada creación que sale de nuestra cocina narra una historia: la del pescador que madruga en la costa, la del agricultor que cultiva con esmero, la de una comunidad que celebra su herencia culinaria con orgullo.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Todo ello se transforma en sabores auténticos, realzados con nuestro toque distintivo de miel dorada, símbolo de armonía, dedicación y sabor local.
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
                <span className="font-serif font-bold text-lg">Chef Jesús María</span>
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
              alt="Chef Jesús María"
              className="w-full h-[600px] object-cover rounded-lg shadow-xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
