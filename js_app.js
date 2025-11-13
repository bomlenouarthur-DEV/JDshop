// Application e-commerce JDShop - Version unifiée et corrigée

class JDShopApp {
    constructor() {
        this.components = {};
        this.init();
    }
    
    init() {
        // Initialiser toutes les fonctionnalités
        this.initializeComponents();
        this.setupEventListeners();
    }
    
    initializeComponents() {
        try {
            // Navigation mobile
            this.setupMobileNavigation();
            
            // Carousel
            if (document.getElementById('carousel')) {
                this.components.carousel = new Carousel('carousel');
            }
            
            // Recherche
            this.setupSearch();
            
            // Panier
            this.components.cart = new ShoppingCart();
            window.shoppingCart = this.components.cart;
            
            // Filtres
            if (document.querySelector('.product')) {
                this.components.filters = new ProductFilters();
            }
            
            // Validation de formulaire
            this.components.validator = new FormValidator();
            
            // Changement de langue
            this.setupLanguageSwitcher();
            
            console.log('JDShop - Toutes les fonctionnalités sont initialisées');
            
        } catch (error) {
            console.error('Erreur lors de l\'initialisation:', error);
        }
    }
    
    setupMobileNavigation() {
        const burger = document.getElementById('menu-burger');
        const navLinks = document.getElementById('nav-links');
        
        if (burger && navLinks) {
            burger.addEventListener('click', function() {
                navLinks.classList.toggle('active');
                burger.classList.toggle('active');
            });
            
            // Fermer le menu en cliquant sur un lien
            const links = navLinks.querySelectorAll('a');
            links.forEach(link => {
                link.addEventListener('click', () => {
                    navLinks.classList.remove('active');
                    burger.classList.remove('active');
                });
            });
            
            // Fermer le menu en cliquant à l'extérieur
            document.addEventListener('click', (event) => {
                if (!navLinks.contains(event.target) && !burger.contains(event.target)) {
                    navLinks.classList.remove('active');
                    burger.classList.remove('active');
                }
            });
        }
    }
    
    setupSearch() {
        const searchInput = document.getElementById("search-input");
        const searchButton = document.getElementById("search-button");
        const productElements = document.querySelectorAll(".product");
        
        if (searchButton && searchInput) {
            const performSearch = () => {
                const query = searchInput.value.toLowerCase().trim();
                
                if (query === '') {
                    // Si la recherche est vide, afficher tous les produits
                    productElements.forEach(product => {
                        product.style.display = "block";
                    });
                    return;
                }
                
                let foundResults = false;
                
                // Parcourir tous les produits
                productElements.forEach(product => {
                    const productName = product.getAttribute("data-name").toLowerCase();
                    
                    // Si le nom du produit correspond à la recherche, on l'affiche, sinon on le cache
                    if (productName.includes(query)) {
                        product.style.display = "block";
                        foundResults = true;
                        
                        // Animation de surbrillance
                        product.classList.add('product-highlight');
                        setTimeout(() => {
                            product.classList.remove('product-highlight');
                        }, 2000);
                    } else {
                        product.style.display = "none";
                    }
                });
                
                // Afficher un message si aucun résultat
                this.showSearchResults(foundResults, query);
            };
            
            searchButton.addEventListener("click", performSearch);
            
            searchInput.addEventListener("keyup", (event) => {
                if (event.key === "Enter") {
                    performSearch();
                }
            });
        }
    }
    
    showSearchResults(foundResults, query) {
        // Supprimer les messages précédents
        const existingMessage = document.querySelector('.search-results-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        if (!foundResults && query !== '') {
            const message = document.createElement('div');
            message.className = 'search-results-message';
            message.style.cssText = `
                text-align: center;
                padding: 2rem;
                background: var(--light-color);
                border-radius: var(--border-radius);
                margin: 1rem auto;
                max-width: 600px;
            `;
            message.innerHTML = `
                <p>Aucun produit trouvé pour "<strong>${query}</strong>"</p>
                <p>Essayez avec d'autres termes de recherche.</p>
            `;
            
            const productGrids = document.querySelectorAll('.product-grid');
            if (productGrids.length > 0) {
                productGrids[0].parentNode.insertBefore(message, productGrids[0]);
            }
        }
    }
    
    setupLanguageSwitcher() {
        const languageSelect = document.getElementById('language-select');
        if (languageSelect) {
            languageSelect.addEventListener('change', (e) => {
                const selectedLanguage = e.target.value;
                JDShopApp.changeLanguage(selectedLanguage);
            });
        }
    }
    
    static changeLanguage(language) {
        // Stocker la préférence de langue
        localStorage.setItem('jdshop-language', language);
        
        // Notification
        const messages = {
            fr: 'Langue changée en Français',
            en: 'Language changed to English',
            es: 'Idioma cambiado a Español',
            de: 'Sprache geändert zu Deutsch'
        };
        
        if (window.shoppingCart) {
            window.shoppingCart.showNotification(messages[language] || messages.fr, 'info');
        }
        
        // Recharger les traductions
        JDShopApp.loadTranslations(language);
    }
    
    static loadTranslations(language) {
        // Cette fonction chargerait les fichiers de traduction
        console.log(`Chargement des traductions pour: ${language}`);
        
        // Exemple de changement de texte basique
        const translations = {
            fr: {
                'search-placeholder': 'Rechercher un produit...',
                'add-to-cart': 'Aj