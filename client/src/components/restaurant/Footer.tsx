import { Facebook, Instagram, Twitter, Bitcoin, CreditCard } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#FAE29C] pt-16 pb-8 text-foreground">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-serif font-bold">Honey Bees</span>
            </div>
            <p className="text-foreground/80 leading-relaxed mb-6">
              Una experiencia culinaria que celebra los sabores locales con el toque dulce de nuestra tierra.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/50 rounded-full flex items-center justify-center hover:bg-white hover:text-primary transition-colors text-foreground">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/50 rounded-full flex items-center justify-center hover:bg-white hover:text-primary transition-colors text-foreground">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/50 rounded-full flex items-center justify-center hover:bg-white hover:text-primary transition-colors text-foreground">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-xl mb-6">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              <li><a href="#hero" className="hover:underline">Inicio</a></li>
              <li><a href="#menu" className="hover:underline">Nuestro Menú</a></li>
              <li><a href="#reservation" className="hover:underline">Reservaciones</a></li>
              <li><a href="#gallery" className="hover:underline">Galería</a></li>
              <li><a href="#contact" className="hover:underline">Contacto</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif font-bold text-xl mb-6">Newsletter</h4>
            <p className="mb-4 text-foreground/80">Recibe nuestras promociones especiales y eventos exclusivos.</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Tu email" 
                className="bg-white/50 border border-white/30 px-4 py-2 rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold hover:bg-primary/90 transition-colors">
                →
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-black/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm opacity-60">
            © {new Date().getFullYear()} Honey Bees Restaurant. Diseñado por Replit Agent.
          </p>
          <div className="flex items-center gap-4 opacity-70">
            <span className="text-sm font-medium">Aceptamos:</span>
            <div className="flex gap-2 items-center" title="PayPal, Binance, MasterCard">
              <span className="font-bold text-xs border border-current px-1 rounded">PayPal</span>
              <Bitcoin size={20} />
              <CreditCard size={20} />
              <span className="font-bold text-xs">MasterCard</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
