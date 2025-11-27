import React from 'react';
import { MOVIES } from '../constants';
import { Movie, Category } from '../types';
import { Clock, Ticket } from 'lucide-react';

interface CinemaProps {
  addToCart: (item: any) => void;
}

export const Cinema: React.FC<CinemaProps> = ({ addToCart }) => {
  const handleBook = (movie: Movie) => {
    addToCart({
      id: movie.id,
      title: `Entrada: ${movie.title}`,
      price: movie.price,
      quantity: 1,
      category: Category.CINEMA
    });
    alert(`Entrada para "${movie.title}" añadida al carrito.`);
  };

  return (
    <div className="pt-20 min-h-screen bg-brand-black text-white">
      {/* Header */}
      <div className="bg-brand-dark py-16 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-serif mb-4">Cartelera</h1>
          <p className="text-gray-400 uppercase tracking-widest text-sm">Programación Diaria • Sala Boutique</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        
        {/* Today's Schedule */}
        <section className="mb-20">
          <h2 className="text-2xl font-serif mb-8 flex items-center">
            <span className="w-2 h-8 bg-white mr-4"></span>
            Proyecciones de Hoy
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {MOVIES.map((movie) => (
              <div key={movie.id} className="flex flex-col md:flex-row bg-neutral-900/50 border border-white/5 hover:border-white/20 transition-all group">
                {/* Poster */}
                <div className="w-full md:w-48 h-64 overflow-hidden relative">
                   <img 
                    src={movie.image} 
                    alt={movie.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                   />
                   <div className="absolute top-2 left-2 bg-black/80 px-2 py-1 text-xs uppercase font-bold text-white border border-white/20">
                     {movie.cycle}
                   </div>
                </div>
                
                {/* Info */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-bold font-serif">{movie.title}</h3>
                      <span className="text-xl font-light text-white/60">{movie.year}</span>
                    </div>
                    <p className="text-sm text-gray-400 mb-4">{movie.director}</p>
                    <p className="text-gray-300 text-sm leading-relaxed mb-6 line-clamp-3">
                      {movie.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
                    <div className="flex items-center text-white">
                      <Clock size={18} className="mr-2" />
                      <span className="font-mono text-lg">{movie.time}</span>
                    </div>
                    <button 
                      onClick={() => handleBook(movie)}
                      className="flex items-center px-6 py-2 bg-white text-black text-sm font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors"
                    >
                      <Ticket size={16} className="mr-2" />
                      {movie.price}€ • Reservar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Upcoming Cycles */}
        <section>
          <h2 className="text-2xl font-serif mb-8 flex items-center">
            <span className="w-2 h-8 bg-white mr-4"></span>
            Próximos Ciclos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {['Semana del Terror', 'Cine de Verano', 'Especial Wong Kar-wai'].map((cycle, i) => (
               <div key={i} className="relative aspect-video bg-neutral-800 flex items-center justify-center border border-white/5 group overflow-hidden cursor-pointer">
                 <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all z-10"></div>
                 {/* Abstract BG Image Placeholder */}
                 <img 
                    src={`https://picsum.photos/seed/${cycle}/600/400`} 
                    alt={cycle}
                    className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105"
                 />
                 <div className="relative z-20 text-center">
                   <h3 className="text-xl font-bold uppercase tracking-widest border-2 border-white p-4 inline-block backdrop-blur-sm">
                     {cycle}
                   </h3>
                 </div>
               </div>
             ))}
          </div>
        </section>

      </div>
    </div>
  );
};
