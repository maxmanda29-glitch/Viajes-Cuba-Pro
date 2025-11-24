import React from 'react';
import { Star, Gift, Award, Crown } from 'lucide-react';

export const Rewards: React.FC = () => {
  return (
    <div className="flex-1 w-full h-full bg-white pt-24 px-6 lg:px-20 overflow-y-auto">
      <div className="max-w-7xl mx-auto pb-20">
        {/* Header */}
        <div className="flex flex-col lg:flex-row items-end justify-between mb-16 animate-fade-in-up">
            <div>
                <span className="text-vc-red font-semibold tracking-widest uppercase text-sm block mb-4">
                    Programa de Fidelización
                </span>
                <h1 className="text-4xl lg:text-6xl font-serif font-bold text-vc-dark">
                    Club PRO Rewards
                </h1>
            </div>
            <div className="mt-6 lg:mt-0 text-right">
                 <p className="text-gray-600 max-w-md text-sm lg:text-base">
                    Tu productividad merece ser recompensada. Escala niveles y desbloquea beneficios exclusivos para ti y tu agencia.
                 </p>
            </div>
        </div>

        {/* Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            {/* Silver */}
            <div className="bg-white p-8 rounded-xl border border-gray-200 relative overflow-hidden group hover:border-gray-400 transition-colors shadow-sm">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                    <Award size={100} className="text-black" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-gray-600 mb-2">Silver</h3>
                <p className="text-xs font-bold text-vc-blue uppercase tracking-wider mb-8">Nivel Inicial</p>
                <ul className="space-y-4 text-gray-500 text-sm mb-8">
                    <li className="flex items-center gap-3"><Star size={14} className="text-gray-400" /> Acceso a tarifas netas</li>
                    <li className="flex items-center gap-3"><Star size={14} className="text-gray-400" /> Soporte estándar</li>
                    <li className="flex items-center gap-3"><Star size={14} className="text-gray-400" /> Newsletter mensual</li>
                </ul>
                <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                    <div className="w-full h-full bg-gray-400"></div>
                </div>
            </div>

            {/* Gold */}
            <div className="bg-vc-blue text-white p-8 rounded-xl border border-vc-blue relative overflow-hidden transform lg:-translate-y-4 shadow-2xl shadow-blue-900/20">
                <div className="absolute top-0 right-0 p-4 opacity-10 text-white">
                    <Crown size={100} />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-2">Gold</h3>
                <p className="text-xs font-bold text-white/80 uppercase tracking-wider mb-8">Más Popular</p>
                <ul className="space-y-4 text-white/90 text-sm mb-8">
                    <li className="flex items-center gap-3"><Star size={14} className="text-yellow-400" /> +2% Comisión extra</li>
                    <li className="flex items-center gap-3"><Star size={14} className="text-yellow-400" /> Upgrades gratuitos (según disp.)</li>
                    <li className="flex items-center gap-3"><Star size={14} className="text-yellow-400" /> Asignación prioritaria</li>
                    <li className="flex items-center gap-3"><Star size={14} className="text-yellow-400" /> Fam trips anuales</li>
                </ul>
                 <button className="w-full py-3 bg-white text-vc-blue font-bold text-sm uppercase tracking-wide hover:bg-gray-100 transition-colors rounded-sm">
                    Ver Requisitos
                </button>
            </div>

            {/* Platinum */}
            <div className="bg-vc-dark text-white p-8 rounded-xl border border-vc-dark relative overflow-hidden group hover:border-gray-600 transition-colors shadow-xl">
                <div className="absolute top-0 right-0 p-4 opacity-10 text-vc-lightBlue">
                    <Gift size={100} />
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-2">Platinum</h3>
                <p className="text-xs font-bold text-vc-lightBlue uppercase tracking-wider mb-8">Solo Invitación</p>
                <ul className="space-y-4 text-gray-300 text-sm mb-8">
                    <li className="flex items-center gap-3"><Star size={14} className="text-vc-lightBlue" /> +5% Comisión extra</li>
                    <li className="flex items-center gap-3"><Star size={14} className="text-vc-lightBlue" /> Account Manager dedicado</li>
                    <li className="flex items-center gap-3"><Star size={14} className="text-vc-lightBlue" /> Acceso a eventos VIP</li>
                    <li className="flex items-center gap-3"><Star size={14} className="text-vc-lightBlue" /> Noches de cortesía ilimitadas</li>
                </ul>
                 <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="w-1/4 h-full bg-vc-lightBlue"></div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};