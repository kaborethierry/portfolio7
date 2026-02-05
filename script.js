// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== GESTION DU LOADER ==========
    const loader = document.querySelector('.loader');
    
    // Masquer le loader après le chargement complet
    window.addEventListener('load', function() {
        setTimeout(function() {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
        }, 1000);
    });
    
    // ========== MENU MOBILE ==========
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Fermer le menu mobile en cliquant sur un lien
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // ========== NAVBAR SCROLL EFFECT ==========
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        const backToTop = document.getElementById('backToTop');
        
        if (window.scrollY > 100) {
            navbar.style.padding = '10px 0';
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
            backToTop.classList.add('active');
        } else {
            navbar.style.padding = '20px 0';
            navbar.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.1)';
            backToTop.classList.remove('active');
        }
    });
    
    // ========== BOUTON RETOUR EN HAUT ==========
    const backToTopBtn = document.getElementById('backToTop');
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ========== ANIMATION DES BARRES DE COMPÉTENCES ==========
    function animateSkills() {
        const skillLevels = document.querySelectorAll('.skill-level');
        
        skillLevels.forEach(skill => {
            const level = skill.getAttribute('data-level');
            skill.style.width = level + '%';
        });
    }
    
    // Lancer l'animation des compétences quand elles sont visibles
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Si c'est la section compétences, animer les barres
                if (entry.target.id === 'competences') {
                    animateSkills();
                }
            }
        });
    }, observerOptions);
    
    // Observer toutes les sections avec la classe fade-in
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    // ========== FORMULAIRE DE CONTACT ==========
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les valeurs du formulaire
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Ici, normalement on enverrait les données à un serveur
            // Pour cet exemple, on simule un envoi réussi
            
            // Afficher un message de confirmation
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Message envoyé!';
            submitBtn.style.backgroundColor = '#10B981';
            
            // Réinitialiser le formulaire
            contactForm.reset();
            
            // Restaurer le bouton après 3 secondes
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.backgroundColor = '';
            }, 3000);
            
            // Envoyer les données par email (simulation)
            const mailtoLink = `mailto:kaborethierry34@gmail.com?subject=Message du portfolio: ${subject}&body=Nom: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
            window.location.href = mailtoLink;
        });
    }
    
    // ========== ANIMATION DES CARDS AU SURVOL ==========
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // ========== METTRE À JOUR L'ANNÉE DANS LE FOOTER ==========
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // ========== ANIMATION DES STATS ==========
    function animateStats() {
        const stats = document.querySelectorAll('.stat-number');
        
        stats.forEach(stat => {
            const target = parseInt(stat.textContent);
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target + '+';
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current) + '+';
                }
            }, 30);
        });
    }
    
    // Lancer l'animation des stats quand la section est visible
    const aboutSection = document.getElementById('propos');
    const aboutObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                aboutObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    if (aboutSection) {
        aboutObserver.observe(aboutSection);
    }
    
    // ========== EFFET DE TYPOGRAPHIE SUR LE TITRE ==========
    const heroTitle = document.querySelector('.hero-title');
    const originalTitle = heroTitle.textContent;
    
    // Créer un effet de lettres colorées
    function createColoredLetters() {
        heroTitle.innerHTML = '';
        const words = originalTitle.split(' ');
        
        words.forEach((word, wordIndex) => {
            const wordSpan = document.createElement('span');
            wordSpan.style.display = wordIndex > 0 ? 'inline-block' : 'inline';
            wordSpan.style.marginLeft = wordIndex > 0 ? '10px' : '0';
            
            for (let i = 0; i < word.length; i++) {
                const letterSpan = document.createElement('span');
                letterSpan.textContent = word[i];
                letterSpan.style.display = 'inline-block';
                letterSpan.style.transition = 'transform 0.3s ease, color 0.3s ease';
                
                // Le mot "Thierry" sera en jaune
                if (word === 'Thierry' || word === 'Thierry') {
                    letterSpan.style.color = '#FFD700';
                } else {
                    letterSpan.style.color = '#1E3A8A';
                }
                
                letterSpan.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-10px)';
                    this.style.color = '#FFD700';
                });
                
                letterSpan.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                    if (word === 'Thierry' || word === 'Thierry') {
                        this.style.color = '#FFD700';
                    } else {
                        this.style.color = '#1E3A8A';
                    }
                });
                
                wordSpan.appendChild(letterSpan);
            }
            
            heroTitle.appendChild(wordSpan);
        });
    }
    
    // Appliquer l'effet après le chargement
    setTimeout(createColoredLetters, 1500);
});