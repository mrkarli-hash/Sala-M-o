import React from 'react';
import { Logo } from '../components/Logo';

export const About: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-neutral-100 text-brand-black">
      {/* Intro */}
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <Logo className="w-24 h-24 mx-auto text-black mb-12" />
        <h1 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
          Cine, Diseño y Moda <br/> bajo el mismo techo.
        </h1>
        <p className="text-lg md:text-xl text-gray-600 font-light leading-relaxed">
          Sala-Mío nace con la misión de ofrecer una forma diferente de vivir el cine. 
          Un espacio cuidado, íntimo y curado donde la proyección es solo el comienzo de la experiencia.
        </p>
      </div>

      {/* Pillars */}
      <div className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="p-6 bg-neutral-50">
            <h3 className="text-lg font-serif font-bold mb-4">Estética Boutique</h3>
            <p className="text-sm text-gray-600">Espacios cálidos, ambientes íntimos y un cuidado extremo del diseño. Lejos de la masificación comercial.</p>
          </div>
          <div className="p-6 bg-neutral-50">
            <h3 className="text-lg font-serif font-bold mb-4">Curaduría</h3>
            <p className="text-sm text-gray-600">Cada película, producto o evento está seleccionado por su valor artístico real. Nada es aleatorio.</p>
          </div>
          <div className="p-6 bg-neutral-50">
            <h3 className="text-lg font-serif font-bold mb-4">Exclusividad</h3>
            <p className="text-sm text-gray-600">Productos limitados, drops únicos y colaboraciones con artistas emergentes.</p>
          </div>
          <div className="p-6 bg-neutral-50">
            <h3 className="text-lg font-serif font-bold mb-4">Comunidad</h3>
            <p className="text-sm text-gray-600">Un espacio donde el público no solo consume, sino que participa. Diseñado para jóvenes creativos y cinéfilos.</p>
          </div>
        </div>
      </div>

      {/* Target & Space Info */}
      <div className="max-w-7xl mx-auto px-4 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
           <img 
            src="https://picsum.photos/id/435/800/1000" 
            alt="Interior minimalista" 
            className="w-full h-auto grayscale shadow-xl"
           />
        </div>
        <div>
          <h2 className="text-3xl font-serif mb-6">El Espacio</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Nuestro local de 400m² alberga dos salas boutique, una concept-store y una zona de cafetería estética.
            La decoración apuesta por tonos neutros, iluminación suave y mobiliario minimalista para crear una atmósfera de calma y exclusividad.
          </p>
          <ul className="space-y-4">
             <li className="flex items-center text-sm font-bold uppercase tracking-widest border-l-2 border-black pl-4">
               Salas de 20-40 personas
             </li>
             <li className="flex items-center text-sm font-bold uppercase tracking-widest border-l-2 border-black pl-4">
               Iluminación regulable y cálida
             </li>
             <li className="flex items-center text-sm font-bold uppercase tracking-widest border-l-2 border-black pl-4">
               Sonido de alta fidelidad
             </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
