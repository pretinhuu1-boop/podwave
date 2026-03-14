/**
 * PodWave Store - Main Public Logic
 */

import { getProducts, getProduct, filterProducts } from './products.js';
import { createProductCard } from '../../components/product-card.js';
import { openProductModal, closeProductModal } from '../../components/modal.js';
import { createReview } from './reviews.js';
import { debounce } from './utils.js';

let currentProducts = [];

const renderProducts = (products) => {
    const grid = document.getElementById('product-grid');
    const emptyState = document.getElementById('empty-state');
    if (!grid) return;
    
    grid.innerHTML = '';

    if (products.length === 0) {
        emptyState?.classList.remove('hidden');
        return;
    } else {
        emptyState?.classList.add('hidden');
    }

    products.forEach(product => {
        const card = createProductCard(product, handleProductClick);
        grid.appendChild(card);
        injectProductSchema(product);
    });
};

const injectProductSchema = (product) => {
    const scriptId = `schema-product-${product.id}`;
    if (document.getElementById(scriptId)) return;

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = scriptId;
    script.textContent = JSON.stringify({
        "@context": "https://schema.org/",
        "@type": "Product",
        "name": product.name,
        "image": product.image,
        "description": product.description || product.flavor || `Pod descartável ${product.name} da marca ${product.brand} com ${product.puffs} puffs.`,
        "brand": {
            "@type": "Brand",
            "name": product.brand
        },
        "offers": {
            "@type": "Offer",
            "url": window.location.href,
            "priceCurrency": "BRL",
            "price": product.price,
            "availability": "https://schema.org/InStock"
        }
    });
    document.head.appendChild(script);
};

const handleProductClick = async (productId) => {
    const product = await getProduct(productId);
    if (product) {
        openProductModal(product, handleReviewSubmit);
    }
};

const handleReviewSubmit = async (productId, rating, comment) => {
    try {
        await createReview(productId, rating, comment);
    } catch (error) {
        console.error("Error submitting review:", error);
        alert("Erro ao enviar avaliação. Tente novamente.");
    }
};

const applyFilters = () => {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;
    
    const searchTerm = searchInput.value;
    const filtered = filterProducts(currentProducts, searchTerm);
    renderProducts(filtered);
};

const debouncedFilter = debounce(applyFilters, 300);

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
    try {
        currentProducts = await getProducts();
        renderProducts(currentProducts);
    } catch (error) {
        console.error("Error loading products:", error);
    }

    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', debouncedFilter);
    }

    const resetFiltersBtn = document.getElementById('reset-filters');
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            renderProducts(currentProducts);
        });
    }

    // Modal close events
    const closeBtn = document.getElementById('close-modal-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeProductModal);
    }

    const modalOverlay = document.getElementById('modal-overlay');
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeProductModal);
    }
});
