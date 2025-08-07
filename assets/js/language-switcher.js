// Language Switcher JavaScript
let currentLanguage = 'en'; // Default language

// Initialize language on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check if there's a saved language preference
    const savedLanguage = localStorage.getItem('preferred-language');
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'es')) {
        currentLanguage = savedLanguage;
    }
    
    // Apply the current language
    applyLanguage(currentLanguage);
    updateLanguageToggle();
});

// Function to toggle between languages
function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'es' : 'en';
    applyLanguage(currentLanguage);
    updateLanguageToggle();
    
    // Save preference to localStorage
    localStorage.setItem('preferred-language', currentLanguage);
}

// Function to apply language translations
function applyLanguage(lang) {
    const elements = document.querySelectorAll('[data-translate]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            // Handle different types of elements
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                if (element.type === 'submit' || element.type === 'button') {
                    element.value = translations[lang][key];
                } else {
                    element.placeholder = translations[lang][key];
                }
            } else {
                // For regular text elements, preserve HTML structure
                const originalHTML = element.innerHTML;
                const hasSpan = originalHTML.includes('<span');
                
                if (hasSpan && key === 'nav-home') {
                    // Special case for Home navigation with sr-only span
                    element.innerHTML = translations[lang][key] + ' <span class="sr-only">(current)</span>';
                } else if (hasSpan && (key === 'cta-consultation' || key === 'cta-consultation-small')) {
                    // Special case for CTA section with small tag
                    if (key === 'cta-consultation') {
                        element.innerHTML = translations[lang][key] + '<br><small>' + translations[lang]['cta-consultation-small'] + '</small>';
                    }
                } else if (element.querySelector('span.ion-paper-airplane')) {
                    // Special case for contact form submit button with icon
                    element.innerHTML = translations[lang][key] + ' <span class="ion-paper-airplane"></span>';
                } else if (element.querySelector('i.ion-heart')) {
                    // Special case for subscribe button with icon
                    element.innerHTML = '<i class="ion-heart"></i> ' + translations[lang][key];
                } else {
                    element.textContent = translations[lang][key];
                }
            }
        }
    });
    
    // Update document language attribute
    document.documentElement.lang = lang;
}

// Function to update the language toggle display
function updateLanguageToggle() {
    const currentLangElement = document.getElementById('current-lang');
    const altLangElement = document.getElementById('alt-lang');
    
    if (currentLangElement && altLangElement) {
        if (currentLanguage === 'en') {
            currentLangElement.textContent = 'EN';
            altLangElement.textContent = 'ES';
        } else {
            currentLangElement.textContent = 'ES';
            altLangElement.textContent = 'EN';
        }
    }
}

// Function to get current language (useful for other scripts)
function getCurrentLanguage() {
    return currentLanguage;
}

// Function to set language programmatically
function setLanguage(lang) {
    if (lang === 'en' || lang === 'es') {
        currentLanguage = lang;
        applyLanguage(currentLanguage);
        updateLanguageToggle();
        localStorage.setItem('preferred-language', currentLanguage);
    }
}
