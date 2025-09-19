// Enhanced JavaScript with Advanced Interactive Elements and Dynamic Effects

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive elements
    initializeInteractiveElements();
    
    // Check if we're on the index page
    if (document.getElementById('nameForm')) {
        handleIndexPage();
    }
    
    // Check if we're on the invite page
    if (document.getElementById('welcomeMessage')) {
        handleInvitePage();
    }
});

// Initialize interactive elements
function initializeInteractiveElements() {
    // Add floating particles effect
    createFloatingParticles();
    
    // Add typing animation to titles
    addTypingAnimation();
    
    // Add scroll-triggered animations
    addScrollAnimations();
    
    // Add interactive hover effects
    addInteractiveHovers();
    
    // Add sound effects (optional)
    addSoundEffects();
}

// Create floating particles effect
function createFloatingParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
        overflow: hidden;
    `;
    
    // Create multiple particles
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 6 + 2}px;
            height: ${Math.random() * 6 + 2}px;
            background: rgba(255, 255, 255, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: floatParticle ${Math.random() * 20 + 10}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        particleContainer.appendChild(particle);
    }
    
    // Add particle animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatParticle {
            0% {
                transform: translateY(100vh) translateX(0) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) translateX(${Math.random() * 200 - 100}px) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(particleContainer);
}

// Add typing animation to titles
function addTypingAnimation() {
    const titles = document.querySelectorAll('h1, .college-subtitle');
    
    titles.forEach(title => {
        const text = title.textContent;
        title.textContent = '';
        title.style.borderRight = '2px solid #667eea';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                title.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                title.style.borderRight = 'none';
            }
        };
        
        setTimeout(typeWriter, 500);
    });
}

// Add scroll-triggered animations
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    const animatedElements = document.querySelectorAll('.welcome-card, .invitation-card, .party-preview, .additional-info, .detail-item');
    animatedElements.forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });
}

// Add interactive hover effects
function addInteractiveHovers() {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', createRippleEffect);
    });
    
    // Add magnetic effect to cards
    const cards = document.querySelectorAll('.welcome-card, .invitation-card, .party-preview, .additional-info');
    cards.forEach(card => {
        card.addEventListener('mousemove', createMagneticEffect);
        card.addEventListener('mouseleave', resetMagneticEffect);
    });
}

// Create ripple effect for buttons
function createRippleEffect(e) {
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    `;
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// Add ripple animation styles
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Create magnetic effect for cards
function createMagneticEffect(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    const moveX = x * 0.1;
    const moveY = y * 0.1;
    
    card.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.02)`;
    card.style.transition = 'transform 0.1s ease-out';
}

function resetMagneticEffect(e) {
    const card = e.currentTarget;
    card.style.transform = 'translate(0, 0) scale(1)';
    card.style.transition = 'transform 0.3s ease-out';
}

// Add sound effects (optional)
function addSoundEffects() {
    // Create audio context for sound effects
    let audioContext;
    
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
        console.log('Web Audio API not supported');
        return;
    }
    
    // Add click sound to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', () => playClickSound(audioContext));
    });
    
    // Add hover sound to interactive elements
    const interactiveElements = document.querySelectorAll('.detail-item, .party-preview li, .additional-info li');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => playHoverSound(audioContext));
    });
}

// Play click sound
function playClickSound(audioContext) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Play hover sound
function playHoverSound(audioContext) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.05);
    
    gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.05);
}

// Enhanced Index Page Handler
function handleIndexPage() {
    const nameForm = document.getElementById('nameForm');
    const userNameInput = document.getElementById('userName');
    
    // Add enhanced form submission event listener
    nameForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const userName = userNameInput.value.trim();
        
        // Enhanced validation
        if (!userName) {
            showEnhancedError('Please enter your name to continue!', userNameInput);
            return;
        }
        
        if (userName.length < 2) {
            showEnhancedError('Please enter a valid name (at least 2 characters)!', userNameInput);
            return;
        }
        
        if (!/^[a-zA-Z\s]+$/.test(userName)) {
            showEnhancedError('Please enter only letters and spaces!', userNameInput);
            return;
        }
        
        // Save name with enhanced storage
        saveUserName(userName);
        
        // Add enhanced loading effect
        showEnhancedLoading();
        
        // Redirect with animation
        setTimeout(() => {
            window.location.href = 'invite.html';
        }, 2000);
    });
    
    // Add real-time validation
    userNameInput.addEventListener('input', function() {
        const value = this.value.trim();
        clearError();
        
        if (value.length > 0) {
            this.style.borderColor = '#48bb78';
            this.style.boxShadow = '0 0 0 3px rgba(72, 187, 120, 0.2)';
        } else {
            this.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            this.style.boxShadow = 'none';
        }
    });
    
    // Add focus effects
    userNameInput.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
        this.parentElement.style.transition = 'transform 0.3s ease';
    });
    
    userNameInput.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
    
    // Auto-focus with animation
    setTimeout(() => {
        userNameInput.focus();
        userNameInput.style.animation = 'inputFocus 0.5s ease-out';
    }, 1000);
}

// Enhanced Invite Page Handler
function handleInvitePage() {
    const welcomeMessage = document.getElementById('welcomeMessage');
    
    // Try to get name from storage
    let userName = getUserName();
    
    if (!userName) {
        showEnhancedError('No name found. Redirecting to home page...');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 3000);
        return;
    }
    
    // Update welcome message with enhanced animation
    updateWelcomeMessage(welcomeMessage, userName);
    
    // Add enhanced celebration effects
    celebrateInvitationEnhanced();
    
    // Add interactive elements
    addInvitePageInteractions();
}

// Enhanced storage functions
function saveUserName(name) {
    // Save to multiple storage methods for reliability
    localStorage.setItem('freshersPartyName', name);
    sessionStorage.setItem('freshersPartyName', name);
    
    // Also save with timestamp
    const userData = {
        name: name,
        timestamp: Date.now(),
        college: 'SRI VASAVI ENGINEERING COLLEGE'
    };
    
    localStorage.setItem('freshersPartyData', JSON.stringify(userData));
}

function getUserName() {
    // Try multiple sources
    let name = localStorage.getItem('freshersPartyName') || 
              sessionStorage.getItem('freshersPartyName');
    
    if (!name) {
        const urlParams = new URLSearchParams(window.location.search);
        name = urlParams.get('name');
    }
    
    return name;
}

// Enhanced error display
function showEnhancedError(message, element = null) {
    clearError();
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'enhanced-error-message';
    errorDiv.innerHTML = `
        <div class="error-icon">⚠️</div>
        <div class="error-text">${message}</div>
    `;
    
    errorDiv.style.cssText = `
        background: linear-gradient(135deg, #ff6b6b, #ee5a24);
        color: white;
        padding: 20px;
        border-radius: 15px;
        margin: 20px 0;
        text-align: center;
        font-weight: 600;
        animation: errorShake 0.5s ease-out, fadeInUp 0.3s ease-out;
        box-shadow: 0 10px 30px rgba(255, 107, 107, 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 15px;
    `;
    
    // Add error animation styles
    const errorStyle = document.createElement('style');
    errorStyle.textContent = `
        @keyframes errorShake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(errorStyle);
    
    const form = document.getElementById('nameForm');
    if (form) {
        form.parentNode.insertBefore(errorDiv, form.nextSibling);
    }
    
    // Highlight input field if provided
    if (element) {
        element.style.borderColor = '#ff6b6b';
        element.style.boxShadow = '0 0 0 3px rgba(255, 107, 107, 0.3)';
        element.style.animation = 'inputError 0.5s ease-out';
    }
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        errorDiv.remove();
        errorStyle.remove();
    }, 5000);
}

// Enhanced loading effect
function showEnhancedLoading() {
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.innerHTML = `
        <div class="loading-spinner"></div>
        <span>Generating Your Invitation...</span>
    `;
    submitBtn.disabled = true;
    
    // Add loading spinner styles
    const loadingStyle = document.createElement('style');
    loadingStyle.textContent = `
        .loading-spinner {
            width: 20px;
            height: 20px;
            border: 2px solid rgba(255, 255, 255, 0.3);
            border-top: 2px solid white;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin-right: 10px;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(loadingStyle);
}

// Update welcome message with animation
function updateWelcomeMessage(element, name) {
    const messages = [
        `Hi ${name}! You are invited to the Freshers Party!`,
        `Welcome ${name}! Get ready for an amazing day!`,
        `${name}, you're officially invited to the party!`,
        `Hey ${name}! The party awaits you!`
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    // Type out the message
    element.textContent = '';
    element.style.borderRight = '2px solid #667eea';
    
    let i = 0;
    const typeWriter = () => {
        if (i < randomMessage.length) {
            element.textContent += randomMessage.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        } else {
            element.style.borderRight = 'none';
        }
    };
    
    setTimeout(typeWriter, 500);
}

// Enhanced celebration effects
function celebrateInvitationEnhanced() {
    // Create enhanced confetti
    createEnhancedConfetti();
    
    // Add success notification
    showSuccessNotification();
    
    // Add floating balloons
    createFloatingBalloons();
}

// Create enhanced confetti
function createEnhancedConfetti() {
    const confettiContainer = document.createElement('div');
    confettiContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1000;
    `;
    
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: absolute;
            width: ${Math.random() * 10 + 5}px;
            height: ${Math.random() * 10 + 5}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * 100}%;
            top: -10px;
            animation: confettiFall ${Math.random() * 3 + 2}s linear infinite;
            animation-delay: ${Math.random() * 2}s;
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
        `;
        confettiContainer.appendChild(confetti);
    }
    
    // Add confetti animation styles
    const confettiStyle = document.createElement('style');
    confettiStyle.textContent = `
        @keyframes confettiFall {
            0% {
                transform: translateY(-100vh) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) rotate(720deg);
                opacity: 0;
            }
        }
    `;
    
    document.head.appendChild(confettiStyle);
    document.body.appendChild(confettiContainer);
    
    setTimeout(() => {
        confettiContainer.remove();
        confettiStyle.remove();
    }, 5000);
}

// Show success notification
function showSuccessNotification() {
    const notification = document.createElement('div');
    notification.innerHTML = `
        <div class="success-icon">🎉</div>
        <div class="success-text">Invitation Generated Successfully!</div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #48bb78, #38a169);
        color: white;
        padding: 20px;
        border-radius: 15px;
        font-weight: 600;
        z-index: 1001;
        animation: slideInRight 0.5s ease-out;
        box-shadow: 0 10px 30px rgba(72, 187, 120, 0.4);
        display: flex;
        align-items: center;
        gap: 15px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Create floating balloons
function createFloatingBalloons() {
    const balloonContainer = document.createElement('div');
    balloonContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 999;
    `;
    
    const balloonEmojis = ['🎈', '🎉', '🎊', '🎁', '⭐', '✨'];
    
    for (let i = 0; i < 10; i++) {
        const balloon = document.createElement('div');
        balloon.textContent = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
        balloon.style.cssText = `
            position: absolute;
            font-size: ${Math.random() * 20 + 20}px;
            left: ${Math.random() * 100}%;
            top: 100%;
            animation: balloonFloat ${Math.random() * 10 + 15}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        balloonContainer.appendChild(balloon);
    }
    
    // Add balloon animation styles
    const balloonStyle = document.createElement('style');
    balloonStyle.textContent = `
        @keyframes balloonFloat {
            0% {
                transform: translateY(0) translateX(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(-120vh) translateX(${Math.random() * 200 - 100}px) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    
    document.head.appendChild(balloonStyle);
    document.body.appendChild(balloonContainer);
    
    setTimeout(() => {
        balloonContainer.remove();
        balloonStyle.remove();
    }, 20000);
}

// Add invite page interactions
function addInvitePageInteractions() {
    // Add click effects to detail items
    const detailItems = document.querySelectorAll('.detail-item');
    detailItems.forEach((item, index) => {
        item.style.setProperty('--i', index);
        
        item.addEventListener('click', function() {
            this.style.animation = 'detailItemClick 0.6s ease-out';
            setTimeout(() => {
                this.style.animation = '';
            }, 600);
        });
    });
    
    // Add detail item click animation
    const clickStyle = document.createElement('style');
    clickStyle.textContent = `
        @keyframes detailItemClick {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(clickStyle);
}

// Enhanced back function
function goBack() {
    // Clear stored data
    localStorage.removeItem('freshersPartyName');
    sessionStorage.removeItem('freshersPartyName');
    localStorage.removeItem('freshersPartyData');
    
    // Add exit animation
    document.body.style.animation = 'fadeOut 0.5s ease-out';
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 500);
}

// Enhanced share function
function shareInvitation() {
    const userName = getUserName() || 'Friend';
    
    const shareText = `Hey! I just got invited to the SRI VASAVI ENGINEERING COLLEGE Freshers Party 2025! Join me for an amazing day of fun, music, and new friendships on September 26th! 🎉`;
    
    if (navigator.share) {
        navigator.share({
            title: 'SRI VASAVI ENGINEERING COLLEGE - Freshers Party Invitation',
            text: shareText,
            url: window.location.href
        }).catch(err => {
            console.log('Error sharing:', err);
            fallbackShareEnhanced(shareText);
        });
    } else {
        fallbackShareEnhanced(shareText);
    }
}

// Enhanced fallback sharing
function fallbackShareEnhanced(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showShareSuccessEnhanced();
        }).catch(() => {
            showShareInstructionsEnhanced(text);
        });
    } else {
        showShareInstructionsEnhanced(text);
    }
}

// Enhanced share success
function showShareSuccessEnhanced() {
    const successDiv = document.createElement('div');
    successDiv.innerHTML = `
        <div class="share-success-icon">📤</div>
        <div class="share-success-text">Invitation copied to clipboard!</div>
    `;
    
    successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        padding: 20px;
        border-radius: 15px;
        font-weight: 600;
        z-index: 1000;
        animation: slideInRight 0.5s ease-out;
        box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
        display: flex;
        align-items: center;
        gap: 15px;
    `;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => successDiv.remove(), 500);
    }, 3000);
}

// Enhanced share instructions
function showShareInstructionsEnhanced(text) {
    const instructionsDiv = document.createElement('div');
    instructionsDiv.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            z-index: 1000;
            max-width: 500px;
            text-align: center;
            animation: modalSlideIn 0.5s ease-out;
        ">
            <h3 style="margin-bottom: 20px; color: #4a5568; font-size: 1.5rem;">Share Your Invitation</h3>
            <p style="margin-bottom: 20px; color: #666; font-size: 1.1rem;">Copy this message and share it with your friends:</p>
            <textarea readonly style="
                width: 100%;
                height: 120px;
                padding: 15px;
                border: 2px solid #e2e8f0;
                border-radius: 10px;
                resize: none;
                font-family: inherit;
                font-size: 1rem;
                margin-bottom: 20px;
                background: rgba(255, 255, 255, 0.8);
            ">${text}</textarea>
            <button onclick="this.parentElement.parentElement.remove()" style="
                background: linear-gradient(135deg, #667eea, #764ba2);
                color: white;
                border: none;
                padding: 12px 30px;
                border-radius: 10px;
                cursor: pointer;
                font-weight: 600;
                font-size: 1rem;
                transition: all 0.3s ease;
            " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">Close</button>
        </div>
    `;
    
    // Add modal animation styles
    const modalStyle = document.createElement('style');
    modalStyle.textContent = `
        @keyframes modalSlideIn {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.8);
            }
            100% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
        }
    `;
    document.head.appendChild(modalStyle);
    
    document.body.appendChild(instructionsDiv);
}

// Add input focus animation styles
const inputStyle = document.createElement('style');
inputStyle.textContent = `
    @keyframes inputFocus {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    @keyframes inputError {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    @keyframes slideInRight {
        0% { transform: translateX(100%); opacity: 0; }
        100% { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        0% { transform: translateX(0); opacity: 1; }
        100% { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes fadeOut {
        0% { opacity: 1; }
        100% { opacity: 0; }
    }
`;
document.head.appendChild(inputStyle);

// Clear error function
function clearError() {
    const existingError = document.querySelector('.error-message, .enhanced-error-message');
    if (existingError) {
        existingError.remove();
    }
}