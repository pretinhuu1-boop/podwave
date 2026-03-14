/**
 * Product Card Component
 */

import { formatCurrency } from '../assets/js/utils.js';

export const createProductCard = (product, onClick) => {
    const card = document.createElement('div');
    card.className = `glass-card rounded-3xl overflow-hidden flex flex-col cursor-pointer ${product.promo ? 'promo-card' : ''}`;
    card.onclick = () => onClick(product.id);

    const promoBadge = product.promo ? `<div class="absolute top-4 right-4 promo-badge-green px-3 py-1 rounded-full text-white z-10">Promoção!</div>` : '';
    const oldPriceHtml = product.promo && product.oldPrice ? `<span class="text-white/30 line-through text-sm mr-2">${formatCurrency(product.oldPrice)}</span>` : '';

    card.innerHTML = `
        <div class="relative aspect-square overflow-hidden group">
            ${promoBadge}
            <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-110 transition duration-500" referrerPolicy="no-referrer" loading="lazy">
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p class="text-xs text-white/80 font-medium">Clique para ver detalhes</p>
            </div>
        </div>
        <div class="p-6 flex-grow flex flex-col">
            <div class="flex justify-between items-start mb-2">
                <span class="text-[10px] uppercase tracking-widest font-black text-[#FF6321]">${product.brand}</span>
                <span class="text-[10px] uppercase tracking-widest font-black text-white/40">${product.puffs} Puffs</span>
            </div>
            <h3 class="text-lg font-bold mb-4 leading-tight">${product.name}</h3>
            <div class="mt-auto">
                <div class="flex items-baseline mb-4">
                    ${oldPriceHtml}
                    <span class="text-2xl font-black text-[#00D4FF]">${formatCurrency(product.price)}</span>
                </div>
                <div class="flex flex-col gap-2">
                    <button class="w-full block text-center border-2 border-white/10 hover:border-white/30 py-3 rounded-xl text-xs font-black uppercase tracking-widest text-white transition">
                        Ver Detalhes
                    </button>
                    <a href="https://wa.me/5511999999999?text=ol%C3%A1%20tenho%20interesse%20no%20'${encodeURIComponent(product.name)}'" 
                       target="_blank" 
                       onclick="event.stopPropagation()"
                       class="w-full block text-center button-orange py-3 rounded-xl text-xs font-black uppercase tracking-widest text-white transition shadow-lg shadow-[#FF6321]/20">
                        Comprar Agora
                    </a>
                </div>
            </div>
        </div>
    `;

    return card;
};
