// ===== APPOINTMENT PAGE JAVASCRIPT =====

document.addEventListener('DOMContentLoaded', function() {
    initAppointmentForm();
    initFAQ();
    initFormValidation();
});

// ===== APPOINTMENT FORM =====
function initAppointmentForm() {
    const form = document.getElementById('appointment-form');
    if (!form) return;

    // Set minimum date for event date and preferred date
    const today = new Date().toISOString().split('T')[0];
    const eventDateInput = document.getElementById('eventDate');
    const preferredDateInput = document.getElementById('preferredDate');
    
    if (eventDateInput) {
        eventDateInput.min = today;
    }
    
    if (preferredDateInput) {
        preferredDateInput.min = today;
    }

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        if (validateAppointmentForm(data)) {
            submitAppointmentForm(data);
        }
    });

    // Real-time validation
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
}

// ===== FORM VALIDATION =====
function validateAppointmentForm(data) {
    let isValid = true;
    const errors = [];

    // Required fields
    const requiredFields = ['service', 'firstName', 'lastName', 'email', 'phone'];
    requiredFields.forEach(field => {
        if (!data[field] || data[field].trim() === '') {
            errors.push(`${getFieldLabel(field)} est requis.`);
            isValid = false;
        }
    });

    // Email validation
    if (data.email && !isValidEmail(data.email)) {
        errors.push('Veuillez entrer une adresse email valide.');
        isValid = false;
    }

    // Phone validation
    if (data.phone && !isValidPhone(data.phone)) {
        errors.push('Veuillez entrer un numéro de téléphone valide.');
        isValid = false;
    }

    // Date validation
    if (data.eventDate && data.eventDate < new Date().toISOString().split('T')[0]) {
        errors.push('La date de l\'événement ne peut pas être dans le passé.');
        isValid = false;
    }

    if (data.preferredDate && data.preferredDate < new Date().toISOString().split('T')[0]) {
        errors.push('La date de rendez-vous ne peut pas être dans le passé.');
        isValid = false;
    }

    // Privacy policy validation
    if (!data.privacy) {
        errors.push('Vous devez accepter la politique de confidentialité.');
        isValid = false;
    }

    if (!isValid) {
        showNotification(errors.join(' '), 'error');
    }

    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';

    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = `${getFieldLabel(fieldName)} est requis.`;
    }

    // Email validation
    if (fieldName === 'email' && value && !isValidEmail(value)) {
        isValid = false;
        errorMessage = 'Veuillez entrer une adresse email valide.';
    }

    // Phone validation
    if (fieldName === 'phone' && value && !isValidPhone(value)) {
        isValid = false;
        errorMessage = 'Veuillez entrer un numéro de téléphone valide.';
    }

    // Date validation
    if ((fieldName === 'eventDate' || fieldName === 'preferredDate') && value) {
        const selectedDate = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            isValid = false;
            errorMessage = 'La date ne peut pas être dans le passé.';
        }
    }

    if (!isValid) {
        showFieldError(field, errorMessage);
    } else {
        clearFieldError(field);
    }

    return isValid;
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    field.classList.add('form__input--error');
    
    const errorElement = document.createElement('div');
    errorElement.className = 'form__error';
    errorElement.textContent = message;
    errorElement.style.cssText = `
        color: #dc3545;
        font-size: 0.875rem;
        margin-top: 0.25rem;
    `;
    
    field.parentNode.appendChild(errorElement);
}

function clearFieldError(field) {
    field.classList.remove('form__input--error');
    
    const existingError = field.parentNode.querySelector('.form__error');
    if (existingError) {
        existingError.remove();
    }
}

function getFieldLabel(fieldName) {
    const labels = {
        'service': 'Type de service',
        'firstName': 'Prénom',
        'lastName': 'Nom',
        'email': 'Email',
        'phone': 'Téléphone',
        'eventDate': 'Date de l\'événement',
        'preferredDate': 'Date de rendez-vous'
    };
    
    return labels[fieldName] || fieldName;
}

// ===== FORM SUBMISSION =====
function submitAppointmentForm(data) {
    const submitButton = document.querySelector('#appointment-form button[type="submit"]');
    const originalText = submitButton.textContent;
    
    // Show loading state
    submitButton.textContent = 'Envoi en cours...';
    submitButton.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // Show success message
        showNotification('Votre demande de rendez-vous a été envoyée avec succès ! Nous vous contacterons dans les 24h.', 'success');
        
        // Reset form
        document.getElementById('appointment-form').reset();
        
        // Track event
        trackEvent('Appointment', 'Form Submitted', data.service);
        
    }, 2000);
}

// ===== FAQ FUNCTIONALITY =====
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq__question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            const answer = this.nextElementSibling;
            
            // Close all other FAQ items
            faqQuestions.forEach(q => {
                if (q !== this) {
                    q.setAttribute('aria-expanded', 'false');
                    q.nextElementSibling.classList.remove('active');
                }
            });
            
            // Toggle current item
            this.setAttribute('aria-expanded', !isExpanded);
            answer.classList.toggle('active');
        });
    });
}

// ===== UTILITY FUNCTIONS =====
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
        <div class="notification__content">
            <span class="notification__message">${message}</span>
            <button class="notification__close" aria-label="Fermer">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'error' ? '#f8d7da' : type === 'success' ? '#d4edda' : '#d1ecf1'};
        color: ${type === 'error' ? '#721c24' : type === 'success' ? '#155724' : '#0c5460'};
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification__close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

function trackEvent(category, action, label) {
    // Placeholder for analytics tracking
    console.log(`Analytics: ${category} - ${action} - ${label}`);
}

// ===== FORM ENHANCEMENTS =====

// Auto-format phone number
document.addEventListener('input', function(e) {
    if (e.target.name === 'phone') {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.startsWith('33')) {
                value = value.substring(2);
            }
            if (value.length >= 10) {
                value = value.substring(0, 10);
                value = value.replace(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
            }
        }
        e.target.value = value;
    }
});

// Service-specific form enhancements
document.addEventListener('change', function(e) {
    if (e.target.name === 'service') {
        const service = e.target.value;
        const eventDateField = document.getElementById('eventDate');
        const guestCountField = document.getElementById('guestCount');
        
        // Make event date required for wedding cakes and events
        if (service === 'wedding-cake' || service === 'event-catering') {
            eventDateField.required = true;
            guestCountField.required = true;
        } else {
            eventDateField.required = false;
            guestCountField.required = false;
        }
    }
});

// ===== ACCESSIBILITY ENHANCEMENTS =====

// Keyboard navigation for FAQ
document.addEventListener('keydown', function(e) {
    if (e.target.classList.contains('faq__question')) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.target.click();
        }
    }
});

// Focus management for form
document.addEventListener('focusin', function(e) {
    if (e.target.matches('.form__input, .form__select, .form__textarea')) {
        e.target.parentNode.classList.add('form__group--focused');
    }
});

document.addEventListener('focusout', function(e) {
    if (e.target.matches('.form__input, .form__select, .form__textarea')) {
        e.target.parentNode.classList.remove('form__group--focused');
    }
});

// ===== EXPORT FOR TESTING =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateAppointmentForm,
        validateField,
        isValidEmail,
        isValidPhone
    };
}
