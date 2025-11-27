import React from 'react';
import { EVENTS } from '../constants';
import { Event, Category } from '../types';
import { Calendar } from 'lucide-react';

interface EventsProps {
  addToCart: (item: any) => void;
}

export const Events: React.FC<EventsProps> = ({ addToCart }) => {
  const handleRSVP = (event: Event) => {
    addToCart({
      id: event.id,
      title: `Evento: ${event.title}`,
      price: event.price,
      quantity: 1,
      category: Category.EVENT
    });
    alert(`Te has apuntado a "${event.title}".`);
  };

  return (
    <div className="pt-20 min-h-screen bg-brand-black text-white">
      <div className="max-w-5xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-serif mb-12 text-center border-b border-white/10 pb-8">Agenda Cultural</h1>
        
        <div className="space-y-12">
          {EVENTS.map((event) => (
            <div key={event.id} className="flex flex-col md:flex-row gap-8 items-start border-b border-white/5 pb-12 last:border-0">
              <div className="w-full md:w-1/3 aspect-video bg-neutral-800 overflow-hidden">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              
              <div className="w-full md:w-2/3 flex flex-col h-full">
                <div className="flex justify-between items-start mb-2">
                   <span className="inline-block px-3 py-1 bg-white/10 text-xs uppercase tracking-widest text-white rounded-full mb-2">
                     {event.type}
                   </span>
                   <span className="text-xl font-bold font-mono">{event.price === 0 ? 'Gratis' : `${event.price}€`}</span>
                </div>
                
                <h2 className="text-3xl font-serif mb-3">{event.title}</h2>
                <div className="flex items-center text-gray-400 mb-4 text-sm font-mono">
                  <Calendar size={16} className="mr-2" />
                  {event.date}
                </div>
                
                <p className="text-gray-300 leading-relaxed mb-6">
                  {event.description}
                </p>
                
                <button 
                  onClick={() => handleRSVP(event)}
                  className="self-start px-8 py-3 border border-white text-white uppercase tracking-widest text-xs font-bold hover:bg-white hover:text-black transition-colors"
                >
                  {event.price === 0 ? 'Reservar Plaza' : 'Comprar Entrada'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
