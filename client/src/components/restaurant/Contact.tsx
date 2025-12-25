import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-primary font-medium tracking-wide mb-2 uppercase text-sm">Ubicación & Contacto</h2>
            <h3 className="text-4xl font-serif font-bold text-foreground mb-8">Visítanos</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-foreground">Dirección</h4>
                  <p className="text-muted-foreground">409 Nova Scotia Trunk 1,<br />Yarmouth, NS B5A 1G3, Canadá</p>
                  <p className="text-sm text-green-600 mt-1 flex items-center gap-1">
                    <span>🅿️</span> Estacionamiento gratuito disponible
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-foreground">Teléfono</h4>
                  <a href="tel:042367856" className="text-muted-foreground hover:text-primary transition-colors">
                    042367856
                  </a>
                  <div className="mt-1">
                    <Button variant="link" className="p-0 h-auto text-primary" onClick={() => window.open('tel:042367856')}>
                      Llamar ahora
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-foreground">Email</h4>
                  <a href="mailto:Honeybess@mail.com" className="text-muted-foreground hover:text-primary transition-colors">
                    Honeybess@mail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-foreground">Horarios</h4>
                  <div className="grid grid-cols-2 gap-x-8 text-muted-foreground text-sm">
                    <span>Lunes - Jueves</span>
                    <span>12:00 PM - 9:00 PM</span>
                    <span>Viernes - Sábado</span>
                    <span>12:00 PM - 10:00 PM</span>
                    <span>Domingo</span>
                    <span>12:00 PM - 9:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="h-[400px] bg-gray-100 rounded-lg overflow-hidden shadow-inner">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2874.588698112341!2d-66.1130006!3d43.837999999999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4b5256191942187f%3A0x66c89736c2e36616!2s409%20Nova%20Scotia%20Trunk%201%2C%20Yarmouth%2C%20NS%20B5A%201G3%2C%20Canada!5e0!3m2!1sen!2sus!4v1703649182000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
