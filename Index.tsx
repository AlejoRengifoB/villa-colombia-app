import Layout from "@/components/Layout";
import NavigationCard from "@/components/NavigationCard";
import { Ticket, Clock, DollarSign, MapPin, Phone, Sparkles } from "lucide-react";
const Index = () => {
  return <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="bg-gradient-hero py-12 px-4">
          <div className="container mx-auto text-center text-primary-foreground">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-semibold">¡La diversión te espera!</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 animate-slide-up">
              Villa Colombia Park
            </h1>
            <p className="text-lg md:text-xl opacity-95 max-w-md mx-auto animate-fade-in" style={{
            animationDelay: "0.2s"
          }}>
              El parque de diversiones donde los sueños de toda la familia se hacen realidad
            </p>
          </div>
          
          {/* Decorative waves */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 120" className="w-full h-auto">
              <path fill="hsl(var(--background))" d="M0,64 C480,120 960,0 1440,64 L1440,120 L0,120 Z" />
            </svg>
          </div>
        </div>
      </section>

      {/* Navigation Cards */}
      <section className="container mx-auto px-4 -mt-4 relative z-10">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <NavigationCard to="/atracciones" icon={Ticket} title="Atracciones" description="Descubre todas nuestras emocionantes atracciones" color="coral" />
          <NavigationCard to="/horarios" icon={Clock} title="Horarios" description="Consulta nuestros horarios de apertura" color="teal" />
          <NavigationCard to="/precios" icon={DollarSign} title="Precios" description="Conoce nuestras tarifas y promociones" color="yellow" />
          <NavigationCard to="/ubicacion" icon={MapPin} title="Ubicación" description="Cómo llegar al parque" color="green" />
          <NavigationCard to="/contacto" icon={Phone} title="Contacto" description="Comunícate con nosotros" color="purple" />
        </div>
      </section>

      {/* Info Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="bg-card rounded-2xl p-6 md:p-8 shadow-lg border border-border animate-fade-in" style={{
        animationDelay: "0.4s"
      }}>
          <h2 className="text-xl md:text-2xl font-bold text-foreground mb-4">
            🎢 ¡Bienvenidos a la aventura!
          </h2>
          <p className="text-muted-foreground leading-relaxed">Villa Colombia Park es el destino perfecto para disfrutar en familia. Con más de 6 increíbles atracciones para todas las edades, áreas verdes, restaurantes y mucho más. ¡Te esperamos para crear recuerdos inolvidables!</p>
        </div>
      </section>
    </Layout>;
};
export default Index;