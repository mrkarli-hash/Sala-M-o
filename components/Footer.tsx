import React from 'react';
import { Logo } from './Logo';
import { Instagram, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-950 border-t border-white/10 text-gray-400 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div className="col-span-1 flex flex-col items-start space-y-4">
          <Logo className="w-12 h-12 text-white" />
          <p className="text-sm leading-relaxed max-w-xs">
            Un icono local y referente cultural en la provincia de Cádiz. Cine, diseño y comunidad.
          </p>
        </div>

        {/* Links */}
        <div className="col-span-1">
          <h4 className="text-white uppercase tracking-widest text-sm font-bold mb-4">Explorar</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#/cine" className="hover:text-white transition-colors">Cartelera</a></li>
            <li><a href="#/tienda" className="hover:text-white transition-colors">Concept Store</a></li>
            <li><a href="#/eventos" className="hover:text-white transition-colors">Eventos & Coloquios</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="col-span-1">
          <h4 className="text-white uppercase tracking-widest text-sm font-bold mb-4">Contacto</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center">
              <MapPin size={16} className="mr-2" />
              <span>Cádiz Centro, España</span>
            </li>
            <li className="flex items-center">
              <Mail size={16} className="mr-2" />
              <span>hola@salamio.com</span>
            </li>
            <li className="flex items-center">
               <Instagram size={16} className="mr-2" />
               <span>@sala.mio</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="col-span-1">
          <h4 className="text-white uppercase tracking-widest text-sm font-bold mb-4">Newsletter</h4>
          <p className="text-xs mb-4">Únete a nuestra comunidad creativa.</p>
          <div className="flex border-b border-gray-600 pb-2">
            <input 
              type="email" 
              placeholder="Tu email" 
              className="bg-transparent w-full outline-none text-white text-sm placeholder-gray-600"
            />
            <button className="text-white text-xs uppercase font-bold hover:text-gray-300">
              Enviar
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-white/5 text-center text-xs text-gray-600 uppercase tracking-widest">
        © {new Date().getFullYear()} Sala-Mío. Todos los derechos reservados.
      </div>
    </footer>
  );
};
