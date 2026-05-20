// Global variables
let selectedState = null;

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeNotification();
    initializeModal();
    initializeForm();
    initializeSmoothScrolling();
});

// Navigation functionality
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
    
    // Close menu when clicking on links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Notification banner functionality
function initializeNotification() {
    const closeBtn = document.querySelector('.close-notification');
    const banner = document.querySelector('.notification-banner');
    
    if (closeBtn && banner) {
        closeBtn.addEventListener('click', () => {
            banner.style.transform = 'translateY(-100%)';
            setTimeout(() => {
                banner.style.display = 'none';
                // Adjust body padding to account for removed banner
                document.body.style.paddingTop = '70px';
            }, 300);
        });
    }
}

// Modal functionality
function initializeModal() {
    const modal = document.getElementById('stateModal');
    const closeBtn = document.querySelector('.close');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Show state information in modal
function showStateInfo(stateName, description) {
    const modal = document.getElementById('stateModal');
    const stateNameElement = document.getElementById('stateName');
    const stateDescriptionElement = document.getElementById('stateDescription');
    
    selectedState = stateName;
    stateNameElement.textContent = stateName;
    stateDescriptionElement.textContent = description;
    
    modal.style.display = 'block';
}

// Select destination from modal
function selectDestination() {
    if (selectedState) {
        // Add visual feedback
        showNotification(`${selectedState} selected! Scroll down to complete your booking.`);
        
        // Close modal
        document.getElementById('stateModal').style.display = 'none';
        
        // Scroll to login section
        document.getElementById('login').scrollIntoView({ 
            behavior: 'smooth' 
        });
        
        // Pre-fill some information if needed
        setTimeout(() => {
            const form = document.getElementById('loginForm');
            if (form) {
                // You could add logic here to pre-select packages based on the state
                highlightRelevantPackages(selectedState);
            }
        }, 1000);
    }
}

// Learn more about state
function learnMore() {
    if (selectedState) {
        showNotification(`Opening detailed information about ${selectedState}...`);
        // In a real application, this could open a detailed page or section
        setTimeout(() => {
            alert(`More detailed information about ${selectedState} would be displayed here in a full application.`);
        }, 500);
    }
}

// Highlight relevant packages based on selected state
function highlightRelevantPackages(stateName) {
    const packageMapping = {
        'Rajasthan': ['cultural-heritage', 'festivals-events'],
        'Kerala': ['nature-wildlife', 'spiritual-wellness'],
        'Goa': ['nature-wildlife', 'food-cuisine'],
        'Kashmir': ['adventure-sports', 'nature-wildlife'],
        'Tamil Nadu': ['cultural-heritage', 'spiritual-wellness'],
        'Gujarat': ['cultural-heritage', 'festivals-events'],
        'Maharashtra': ['cultural-heritage', 'food-cuisine'],
        'Karnataka': ['cultural-heritage', 'nature-wildlife'],
        'Punjab': ['cultural-heritage', 'festivals-events'],
        'Uttar Pradesh': ['cultural-heritage', 'spiritual-wellness'],
        'Telangana' : [ 'tech & temples' ],
        'Himachal Pradesh' : ['cultural-heritage','snow-kissed valleys'],
        'Andhra Pradesh' : ['cultural-heritage','seashore-core'],
        'Nagaland' : ['cultural-heritage','nature-wildlife'],
        'Manipur' : ['cultural-heritage', 'festival-events'],
        'Mizoram' : ['cultural-heritage', 'nature-wildlife'],
        'Tripura' : ['cultural-heritage', 'nature-wildlife'],
        'Arunachal Pradesh' : ['cultural-heritage', 'spiritual-wellness'],
        'Meghalaya' : ['cultural-heritage', 'spiritual-wellness'],
        'Sikkim' : ['cultural-heritage', 'spiritual-wellness'],
        'Assam' : ['adventure-sports', 'nature-wildlife'],
        'Haryana' : ['cultural-heritage', 'festivals-events'],
        'Uttarkhand' : ['nature-wildlife', 'spiritual-wellness'],
        'Chhattisgarh' : ['nature-wildlife'],
        'Orrisa' : ['nature', 'seashore', 'spiritual-wellness'],
        'Jharkhand': ['nature', 'wild-life'],
        'Bihar' : ['cultural-heritage', 'festivals-events'],
        'Delhi' : ['tech','monuments']
    };
    
    const relevantPackages = packageMapping[stateName] || [];
    
    relevantPackages.forEach(packageValue => {
        const checkbox = document.querySelector(`input[name="packages"][value="${packageValue}"]`);
        if (checkbox) {
            checkbox.checked = true;
            // Add a highlight effect
            const card = checkbox.nextElementSibling;
            if (card) {
                card.style.animation = 'pulse 1s ease-in-out';
            }
        }
    });
}

// Form functionality
function initializeForm() {
    const form = document.getElementById('loginForm');
    
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
}

// Handle form submission
function handleFormSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = {};
    
    // Get all form data
    for (let [key, value] of formData.entries()) {
        if (data[key]) {
            // Handle multiple values (checkboxes)
            if (Array.isArray(data[key])) {
                data[key].push(value);
            } else {
                data[key] = [data[key], value];
            }
        } else {
            data[key] = value;
        }
    }
    
    // Get selected packages
    const selectedPackages = [];
    document.querySelectorAll('input[name="packages"]:checked').forEach(checkbox => {
        selectedPackages.push(checkbox.value);
    });
    data.packages = selectedPackages;
    
    // Show success message
    showFormSuccess(data);
}

// Show form success message
function showFormSuccess(data) {
    const modal = createSuccessModal(data);
    document.body.appendChild(modal);
    
    setTimeout(() => {
        modal.style.display = 'block';
    }, 100);
}

// Create success modal
function createSuccessModal(data) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'none';
    
    const accommodation = data.accommodation || 'homestays';
    const packages = data.packages || [];
    const packageText = packages.length > 0 ? packages.join(', ') : 'custom packages';
    
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="this.closest('.modal').remove()">&times;</span>
            <div style="text-align: center; padding: 20px;">
                <i class="fas fa-check-circle" style="font-size: 4rem; color: #4CAF50; margin-bottom: 20px;"></i>
                <h3 style="color: #333; margin-bottom: 20px;">Booking Request Submitted!</h3>
                <div style="background: #f8f9fa; padding: 20px; border-radius: 10px; margin: 20px 0; text-align: left;">
                    <h4 style="color: #FF9933; margin-bottom: 15px;">Your Trip Details:</h4>
                    <p><strong>Name:</strong> ${data.fullName}</p>
                    <p><strong>Email:</strong> ${data.email}</p>
                    <p><strong>Travelers:</strong> ${data.persons} person(s)</p>
                    <p><strong>Duration:</strong> ${data.duration} week(s)</p>
                    <p><strong>Accommodation:</strong> ${accommodation}</p>
                    <p><strong>Interests:</strong> ${packageText}</p>
                    ${selectedState ? `<p><strong>Preferred State:</strong> ${selectedState}</p>` : ''}
                </div>
                <p style="color: #666; margin-bottom: 20px;">
                    Our travel experts will contact you within 24 hours with a personalized itinerary and pricing.
                </p>
                <button class="btn primary" onclick="this.closest('.modal').remove()">
                    Great! I'll wait for your call
                </button>
            </div>
        </div>
    `;
    
    return modal;
}

// Number input functionality
function changeValue(inputId, change) {
    const input = document.getElementById(inputId);
    if (input) {
        const currentValue = parseInt(input.value);
        const newValue = Math.max(1, currentValue + change);
        
        // Set maximum limits
        const maxValues = {
            'persons': 20,
            'duration': 12
        };
        
        if (newValue <= maxValues[inputId]) {
            input.value = newValue;
        }
    }
}

// Smooth scrolling for navigation links
function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 120; // Account for fixed navbar and notification
                const targetPosition = target.offsetTop - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Show notification
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.temp-notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = 'temp-notification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#FF9933'};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 9999;
        font-weight: 500;
        animation: slideInRight 0.5s ease;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 5000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'linear-gradient(135deg, rgba(255,153,51,0.95), rgba(255,107,26,0.95))';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'linear-gradient(135deg, #FF9933, #FF6B1A)';
        navbar.style.backdropFilter = 'none';
    }
});

// Initialize intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .review-card, .feature, .stat');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
    });
});

// Add fadeInUp animation
const fadeStyle = document.createElement('style');
fadeStyle.textContent = `
    @keyframes fadeInUp {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(fadeStyle);