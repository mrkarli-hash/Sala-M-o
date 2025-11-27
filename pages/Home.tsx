import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Film, ShoppingBag, Users } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 bg-brand-black z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-800 via-brand-black to-brand-black opacity-40"></div>
           {/* Animated grain or texture could go here */}
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-8 animate-fade-in-up">
          <h2 className="text-sm md:text-base uppercase tracking-[0.3em] text-gray-400">Cádiz • Cultura • Diseño</h2>
          <h1 className="text-5xl md:text-7xl font-serif text-white font-medium leading-tight">
            Una nueva forma <br/> de vivir el cine
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-light">
            Más íntimo. Más estético. Sala-Mío fusiona cine boutique, moda independiente y experiencias exclusivas.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Link to="/cine" className="px-8 py-3 bg-white text-black font-bold uppercase tracking-widest text-sm hover:bg-gray-200 transition-colors w-full sm:w-auto">
              Ver Cartelera
            </Link>
            <Link to="/filosofia" className="px-8 py-3 border border-white/30 text-white font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-colors w-full sm:w-auto">
              El Proyecto
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-24 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          
          <div className="group p-8 border border-white/5 hover:border-white/20 transition-all duration-500">
            <Film className="w-8 h-8 mx-auto text-white mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-serif text-white mb-4">Cine Boutique</h3>
            <p className="text-gray-400 font-light mb-6">
              Salas íntimas para 20-40 personas. Clásicos, cine de autor y ciclos temáticos seleccionados por curaduría.
            </p>
            <Link to="/cine" className="inline-flex items-center text-xs uppercase tracking-widest text-white border-b border-transparent group-hover:border-white pb-1 transition-all">
              Programación <ArrowRight size={14} className="ml-2" />
            </Link>
          </div>

          <div className="group p-8 border border-white/5 hover:border-white/20 transition-all duration-500">
            <ShoppingBag className="w-8 h-8 mx-auto text-white mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-serif text-white mb-4">Concept Store</h3>
            <p className="text-gray-400 font-light mb-6">
              Moda independiente, drops exclusivos (Kiko Kostadinov, Our Legacy) y objetos de diseño curated.
            </p>
            <Link to="/tienda" className="inline-flex items-center text-xs uppercase tracking-widest text-white border-b border-transparent group-hover:border-white pb-1 transition-all">
              Ir a Tienda <ArrowRight size={14} className="ml-2" />
            </Link>
          </div>

          <div className="group p-8 border border-white/5 hover:border-white/20 transition-all duration-500">
            <Users className="w-8 h-8 mx-auto text-white mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-serif text-white mb-4">Comunidad</h3>
            <p className="text-gray-400 font-light mb-6">
              Un punto de encuentro creativo. Coloquios, fiestas temáticas y colaboraciones artísticas.
            </p>
            <Link to="/eventos" className="inline-flex items-center text-xs uppercase tracking-widest text-white border-b border-transparent group-hover:border-white pb-1 transition-all">
              Agenda <ArrowRight size={14} className="ml-2" />
            </Link>
          </div>

        </div>
      </section>

      {/* Quote/Vibe Section */}
      <section className="py-32 bg-brand-black relative flex items-center justify-center">
         <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/noise.png')]"></div>
         <div className="relative max-w-3xl mx-auto px-4 text-center">
           <blockquote className="text-2xl md:text-4xl font-serif italic text-white leading-relaxed">
             "Lejos de los grandes complejos comerciales, Sala-Mío quiere convertirse en un icono local."
           </blockquote>
           <div className="mt-8 w-16 h-1 bg-white mx-auto"></div>
         </div>
      </section>
    </div>
  );
};
