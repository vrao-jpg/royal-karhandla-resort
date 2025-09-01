// Royal Karhandla Resort - Interactive Features
// Fixed version addressing navigation and functionality issues

class RoyalKarhandlaApp {
    constructor() {
        this.currentSection = 'home';
        this.mobileMenuOpen = false;
        this.isLoading = false;
        
        this.init();
    }
    
    init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setupEventListeners());
        } else {
            this.setupEventListeners();
        }
    }
    
    setupEventListeners() {
        // Mobile menu toggle
        this.setupMobileMenu();
        
        // Navigation handling
        this.setupNavigation();
        
        // Gallery filtering
        this.setupGallery();
        
        // Contact form handling
        this.setupContactForm();
        
        // Package and accommodation interactions
        this.setupInteractiveElements();
        
        // Handle browser back/forward buttons
        this.setupHistoryHandling();
        
        // Set up intersection observers for animations
        this.setupScrollAnimations();
        
        // Initialize the current section based on URL hash
        this.initializeCurrentSection();
        
        console.log('Royal Karhandla Resort app initialized successfully');
    }
    
    // Mobile Menu Management
    setupMobileMenu() {
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navMenu = document.getElementById('navMenu');
        
        if (mobileMenuBtn && navMenu) {
            mobileMenuBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.toggleMobileMenu();
            });
            
            // Close menu when clicking on a navigation link
            const navLinks = navMenu.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    if (this.mobileMenuOpen) {
                        this.toggleMobileMenu();
                    }
                });
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (this.mobileMenuOpen && 
                    !navMenu.contains(e.target) && 
                    !mobileMenuBtn.contains(e.target)) {
                    this.toggleMobileMenu();
                }
            });
        }
    }
    
    toggleMobileMenu() {
        const navMenu = document.getElementById('navMenu');
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        
        if (navMenu && mobileMenuBtn) {
            this.mobileMenuOpen = !this.mobileMenuOpen;
            
            navMenu.classList.toggle('active', this.mobileMenuOpen);
            mobileMenuBtn.setAttribute('aria-expanded', this.mobileMenuOpen.toString());
            
            // Animate hamburger lines
            const lines = mobileMenuBtn.querySelectorAll('.hamburger-line');
            lines.forEach((line, index) => {
                if (this.mobileMenuOpen) {
                    if (index === 0) line.style.transform = 'rotate(45deg) translate(6px, 6px)';
                    if (index === 1) line.style.opacity = '0';
                    if (index === 2) line.style.transform = 'rotate(-45deg) translate(6px, -6px)';
                } else {
                    line.style.transform = '';
                    line.style.opacity = '';
                }
            });
        }
    }
    
    // Navigation Management - Fixed version
    setupNavigation() {
        // Handle all navigation links with data-section attribute
        const navLinks = document.querySelectorAll('[data-section]');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetSection = link.getAttribute('data-section');
                console.log('Navigation clicked:', targetSection);
                this.navigateToSection(targetSection);
            });
        });
        
        // Handle direct hash links
        const hashLinks = document.querySelectorAll('a[href^="#"]');
        hashLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href && href.length > 1) {
                    e.preventDefault();
                    const sectionName = href.substring(1);
                    console.log('Hash link clicked:', sectionName);
                    this.navigateToSection(sectionName);
                }
            });
        });
    }
    
    navigateToSection(sectionName) {
        console.log('Navigating to section:', sectionName);
        
        if (this.isLoading || sectionName === this.currentSection) {
            console.log('Navigation cancelled - loading or same section');
            return;
        }
        
        // Check if target section exists
        const targetSection = document.getElementById(sectionName);
        if (!targetSection) {
            console.error('Target section not found:', sectionName);
            return;
        }
        
        // Show loading state
        this.setLoadingState(true);
        
        // Update URL without page reload
        if (history.pushState) {
            history.pushState({ section: sectionName }, '', `#${sectionName}`);
        } else {
            window.location.hash = sectionName;
        }
        
        // Hide current section
        const currentSectionEl = document.getElementById(this.currentSection);
        if (currentSectionEl) {
            currentSectionEl.classList.remove('active');
            console.log('Hidden section:', this.currentSection);
        }
        
        // Update navigation active states
        this.updateNavActiveStates(sectionName);
        
        // Show new section with a slight delay for smooth transition
        setTimeout(() => {
            targetSection.classList.add('active');
            this.currentSection = sectionName;
            console.log('Activated section:', sectionName);
            
            // Scroll to top of new section
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            // Trigger any section-specific functionality
            this.handleSectionSpecificLogic(sectionName);
            
            this.setLoadingState(false);
        }, 150);
    }
    
    updateNavActiveStates(activeSection) {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            const linkSection = link.getAttribute('data-section');
            if (linkSection === activeSection) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
    
    setLoadingState(loading) {
        this.isLoading = loading;
        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.classList.toggle('loading', loading);
        }
    }
    
    handleSectionSpecificLogic(sectionName) {
        switch (sectionName) {
            case 'gallery':
                this.initializeGallery();
                break;
            case 'contact':
                this.focusContactForm();
                break;
            case 'packages':
                this.animatePackageCards();
                break;
            default:
                break;
        }
    }
    
    // Gallery Management
    setupGallery() {
        const categoryButtons = document.querySelectorAll('.category-btn');
        categoryButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const category = btn.getAttribute('data-category');
                this.filterGallery(category);
            });
        });
    }
    
    filterGallery(category) {
        console.log('Filtering gallery:', category);
        
        // Update active button
        const categoryButtons = document.querySelectorAll('.category-btn');
        categoryButtons.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-category') === category);
        });
        
        // Filter gallery items
        const galleryItems = document.querySelectorAll('.gallery-item');
        galleryItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            const shouldShow = category === 'all' || itemCategory === category;
            
            if (shouldShow) {
                item.classList.remove('hidden');
                item.style.display = 'block';
            } else {
                item.classList.add('hidden');
                setTimeout(() => {
                    if (item.classList.contains('hidden')) {
                        item.style.display = 'none';
                    }
                }, 150);
            }
        });
    }
    
    initializeGallery() {
        // Reset gallery to show all items
        this.filterGallery('all');
        
        // Add click handlers for lightbox functionality (placeholder)
        const galleryItems = document.querySelectorAll('.gallery-item');
        galleryItems.forEach(item => {
            item.addEventListener('click', () => this.openLightbox(item));
        });
    }
    
    openLightbox(item) {
        // Placeholder for lightbox functionality
        const placeholderContent = item.querySelector('.placeholder-content p');
        if (placeholderContent) {
            this.showNotification(`Viewing ${placeholderContent.textContent}`, 'info');
        }
    }
    
    // Contact Form Management
    setupContactForm() {
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleContactFormSubmit(e));
            
            // Set minimum dates for check-in and check-out
            this.setupDateInputs();
        }
    }
    
    setupDateInputs() {
        const checkinInput = document.getElementById('checkin');
        const checkoutInput = document.getElementById('checkout');
        
        if (checkinInput && checkoutInput) {
            // Set minimum date to today
            const today = new Date().toISOString().split('T')[0];
            checkinInput.setAttribute('min', today);
            checkoutInput.setAttribute('min', today);
            
            // Update checkout minimum when checkin changes
            checkinInput.addEventListener('change', () => {
                const checkinDate = new Date(checkinInput.value);
                checkinDate.setDate(checkinDate.getDate() + 1);
                checkoutInput.setAttribute('min', checkinDate.toISOString().split('T')[0]);
                
                // Clear checkout if it's before new minimum
                if (checkoutInput.value && new Date(checkoutInput.value) <= new Date(checkinInput.value)) {
                    checkoutInput.value = '';
                }
            });
        }
    }
    
    handleContactFormSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const formObject = {};
        
        // Convert FormData to object
        for (let [key, value] of formData.entries()) {
            formObject[key] = value;
        }
        
        // Basic form validation
        if (!this.validateContactForm(formObject)) {
            return;
        }
        
        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            this.showNotification('Thank you for your inquiry! We will contact you soon.', 'success');
            e.target.reset();
            
            // Reset submit button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Generate email link as fallback
            this.generateEmailLink(formObject);
        }, 1500);
    }
    
    validateContactForm(formData) {
        const requiredFields = ['name', 'email', 'phone'];
        const errors = [];
        
        requiredFields.forEach(field => {
            if (!formData[field] || formData[field].trim() === '') {
                errors.push(`${field.charAt(0).toUpperCase() + field.slice(1)} is required`);
            }
        });
        
        // Email validation
        if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errors.push('Please enter a valid email address');
        }
        
        // Phone validation (basic)
        if (formData.phone && !/^[\+]?[\d\s\-\(\)]{10,}$/.test(formData.phone)) {
            errors.push('Please enter a valid phone number');
        }
        
        if (errors.length > 0) {
            this.showNotification(errors.join('<br>'), 'error');
            return false;
        }
        
        return true;
    }
    
    generateEmailLink(formData) {
        const subject = encodeURIComponent('Booking Inquiry - Royal Karhandla Resort');
        const body = encodeURIComponent(`
Dear Royal Karhandla Resort Team,

I would like to make an inquiry about booking accommodation at your resort.

Guest Details:
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Number of Guests: ${formData.guests || 'Not specified'}

Stay Details:
Check-in Date: ${formData.checkin || 'Flexible'}
Check-out Date: ${formData.checkout || 'Flexible'}
Accommodation Preference: ${formData.accommodation || 'Any suitable option'}

Message:
${formData.message || 'No additional message'}

Please contact me with availability and pricing information.

Best regards,
${formData.name}
        `);
        
        const emailLink = `mailto:royalkarhandlaresort@gmail.com?subject=${subject}&body=${body}`;
        console.log('Email link generated for booking inquiry');
    }
    
    focusContactForm() {
        setTimeout(() => {
            const nameInput = document.getElementById('name');
            if (nameInput) {
                nameInput.focus();
            }
        }, 300);
    }
    
    // Interactive Elements - Fixed version
    setupInteractiveElements() {
        // Package inquiry buttons
        const packageButtons = document.querySelectorAll('.package-cta');
        packageButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handlePackageInquiry(btn);
            });
        });
        
        // Accommodation inquiry buttons
        const accommodationButtons = document.querySelectorAll('.accommodation-cta');
        accommodationButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleAccommodationInquiry(btn);
            });
        });
        
        // Phone number links
        const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
        phoneLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.trackPhoneCall(link.getAttribute('href'));
            });
        });
        
        // Activity booking buttons
        const activityButtons = document.querySelectorAll('.activity-card .btn');
        activityButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleActivityInquiry(btn);
            });
        });
        
        // Hero action buttons
        const heroButtons = document.querySelectorAll('.hero-actions .btn');
        heroButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const targetSection = btn.getAttribute('data-section');
                if (targetSection) {
                    e.preventDefault();
                    this.navigateToSection(targetSection);
                }
            });
        });
    }
    
    handlePackageInquiry(button) {
        const packageCard = button.closest('.package-card');
        const packageName = packageCard.querySelector('h3').textContent;
        
        this.showNotification(`Preparing inquiry for ${packageName}...`, 'info');
        
        // Navigate to contact form with pre-filled information
        setTimeout(() => {
            this.navigateToSection('contact');
            setTimeout(() => {
                const messageField = document.getElementById('message');
                if (messageField) {
                    messageField.value = `I am interested in the ${packageName}. Please provide more details about availability and pricing.`;
                    messageField.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 500);
        }, 1000);
    }
    
    handleAccommodationInquiry(button) {
        const accommodationCard = button.closest('.accommodation-card');
        const accommodationType = accommodationCard.querySelector('h3').textContent;
        
        this.showNotification(`Preparing inquiry for ${accommodationType}...`, 'info');
        
        setTimeout(() => {
            this.navigateToSection('contact');
            setTimeout(() => {
                const accommodationSelect = document.getElementById('accommodation');
                const messageField = document.getElementById('message');
                
                if (accommodationSelect) {
                    // Map accommodation types to select values
                    const typeMapping = {
                        'Single Cottage': 'single-cottage',
                        'Hunting Tents': 'hunting-tents',
                        'Maharaja Tents': 'maharaja-tents',
                        'Villa': 'villa'
                    };
                    
                    accommodationSelect.value = typeMapping[accommodationType] || '';
                }
                
                if (messageField) {
                    messageField.value = `I am interested in booking a ${accommodationType}. Please provide availability and pricing information.`;
                    messageField.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 500);
        }, 1000);
    }
    
    handleActivityInquiry(button) {
        const activityCard = button.closest('.activity-card');
        const activityName = activityCard ? activityCard.querySelector('h3').textContent : 'Safari';
        
        if (button.textContent.includes('Book Safari')) {
            this.showNotification('Connecting you to safari booking...', 'info');
            setTimeout(() => {
                window.open(`tel:+918669667898`, '_self');
            }, 1500);
        } else {
            this.showNotification(`Preparing inquiry for ${activityName}...`, 'info');
            setTimeout(() => {
                this.navigateToSection('contact');
                setTimeout(() => {
                    const messageField = document.getElementById('message');
                    if (messageField) {
                        messageField.value = `I am interested in ${activityName}. Please provide more information about timing and availability.`;
                        messageField.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                }, 500);
            }, 1000);
        }
    }
    
    trackPhoneCall(phoneNumber) {
        console.log('Phone call initiated:', phoneNumber);
        this.showNotification('Opening phone dialer...', 'info');
    }
    
    // Scroll Animations
    setupScrollAnimations() {
        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        // Observe elements that should animate on scroll
        const animatedElements = document.querySelectorAll('.feature-card, .testimonial-card, .accommodation-card, .package-card, .amenity-item');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            observer.observe(el);
        });
    }
    
    animatePackageCards() {
        const packageCards = document.querySelectorAll('.package-card');
        packageCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.transform = 'translateY(0) scale(1)';
                card.style.opacity = '1';
            }, index * 150);
        });
    }
    
    // History Management
    setupHistoryHandling() {
        window.addEventListener('popstate', (event) => {
            const section = event.state?.section || this.getHashFromUrl() || 'home';
            this.navigateToSection(section);
        });
    }
    
    getHashFromUrl() {
        return window.location.hash.substring(1);
    }
    
    initializeCurrentSection() {
        // Check URL hash and navigate to appropriate section
        const hash = this.getHashFromUrl();
        const initialSection = hash || 'home';
        
        console.log('Initializing with section:', initialSection);
        
        // Ensure home section is visible by default
        const homeSection = document.getElementById('home');
        if (homeSection && initialSection === 'home') {
            homeSection.classList.add('active');
            this.currentSection = 'home';
            this.updateNavActiveStates('home');
        } else if (document.getElementById(initialSection)) {
            this.navigateToSection(initialSection);
        } else {
            this.navigateToSection('home');
        }
    }
    
    // Notification System
    showNotification(message, type = 'info') {
        console.log('Showing notification:', message, type);
        
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());
        
        // Create new notification
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--color-surface);
            border: 1px solid var(--color-border);
            border-radius: var(--radius-base);
            box-shadow: var(--shadow-lg);
            padding: var(--space-16);
            max-width: 300px;
            z-index: 1001;
            transition: all 0.3s ease;
            transform: translateX(100%);
        `;
        
        // Type-specific styling
        if (type === 'success') {
            notification.style.borderColor = 'var(--color-success)';
        } else if (type === 'error') {
            notification.style.borderColor = 'var(--color-error)';
        } else if (type === 'info') {
            notification.style.borderColor = 'var(--color-primary)';
        }
        
        // Style the content
        const content = notification.querySelector('.notification-content');
        content.style.cssText = `
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: var(--space-8);
            color: var(--color-text);
        `;
        
        const closeButton = notification.querySelector('.notification-close');
        closeButton.style.cssText = `
            background: none;
            border: none;
            font-size: var(--font-size-xl);
            cursor: pointer;
            color: var(--color-text-secondary);
            padding: 0;
            line-height: 1;
            min-width: 24px;
            min-height: 24px;
        `;
        
        // Add to DOM and animate in
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 50);
        
        // Auto-remove after 4 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => notification.remove(), 300);
            }
        }, 4000);
    }
}

// Initialize the application when DOM is ready
const app = new RoyalKarhandlaApp();

// Export for potential external access
window.RoyalKarhandlaApp = app;

// Handle keyboard navigation
document.addEventListener('keydown', (e) => {
    // ESC key closes mobile menu
    if (e.key === 'Escape' && app.mobileMenuOpen) {
        app.toggleMobileMenu();
    }
});

// Performance monitoring
window.addEventListener('load', () => {
    console.log('Royal Karhandla Resort website loaded successfully');
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);
    if (app && app.showNotification) {
        app.showNotification('An error occurred. Please refresh the page if problems persist.', 'error');
    }
});

// Handle offline/online status
window.addEventListener('offline', () => {
    if (app && app.showNotification) {
        app.showNotification('You are currently offline. Some features may not work properly.', 'error');
    }
});

window.addEventListener('online', () => {
    if (app && app.showNotification) {
        app.showNotification('Connection restored!', 'success');
    }
});