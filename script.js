// Discord Invisible Name Generator
// Store the invisible characters
const invisibleCharacters = {
    universal: '\u3164',  // U+3164 Hangul Filler
    special: '\u115F'      // U+115F Hangul Choseong Filler
};

// Copy invisible name to clipboard
function copyInvisibleName(type, button) {
    const character = invisibleCharacters[type];

    // Create temporary textarea element
    const textarea = document.createElement('textarea');
    textarea.value = character;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);

    // Select and copy
    textarea.select();
    try {
        const successful = document.execCommand('copy');
        if (successful) {
            showCopiedFeedback(button);
        }
    } catch (err) {
        console.error('Failed to copy:', err);
        // Fallback for modern browsers
        if (navigator.clipboard) {
            navigator.clipboard.writeText(character).then(() => {
                showCopiedFeedback(button);
            }).catch(err => {
                console.error('Clipboard API failed:', err);
            });
        }
    }

    // Remove temporary element
    document.body.removeChild(textarea);
}

// Show visual feedback when copied
function showCopiedFeedback(button) {
    const originalText = button.textContent;
    button.textContent = '✅ Copied!';
    button.classList.add('bg-green-600', 'hover:bg-green-700');

    // Remove original color classes
    button.classList.remove('bg-discord-blurple', 'hover:bg-blue-600', 'bg-purple-600', 'hover:bg-purple-700');

    // Revert after 2 seconds
    setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove('bg-green-600', 'hover:bg-green-700');

        // Restore original color classes based on button
        if (originalText.includes('Universal')) {
            button.classList.add('bg-discord-blurple', 'hover:bg-blue-600');
        } else {
            button.classList.add('bg-purple-600', 'hover:bg-purple-700');
        }
    }, 2000);
}

// Add smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.bg-card').forEach(el => {
    observer.observe(el);
});

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    // Add loading animation removal
    document.body.classList.add('loaded');
});

// Add keyboard shortcut for copying (Ctrl/Cmd + C for universal character)
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'c' && !window.getSelection().toString()) {
        // Only trigger if no text is selected
        const universalButton = document.querySelector('button[onclick*="universal"]');
        if (universalButton && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
            copyInvisibleName('universal', universalButton);
        }
    }
});