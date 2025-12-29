// ============================================
// Theme Toggle Functionality
// ============================================
(function() {
    // Get theme toggle button
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle?.querySelector('.theme-icon');
    
    // Get current theme from localStorage or default to light
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    // Update icon based on current theme
    if (themeIcon) {
        themeIcon.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
    }
    
    // Theme toggle handler
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            if (themeIcon) {
                themeIcon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
            }
        });
    }
})();

// ============================================
// Solution Toggle Functionality
// ============================================
(function() {
    // Initialize solution toggles
    document.addEventListener('DOMContentLoaded', function() {
        const solutionToggles = document.querySelectorAll('.solution-toggle');
        
        solutionToggles.forEach(toggle => {
            toggle.addEventListener('click', function() {
                const solutionContent = this.nextElementSibling;
                
                if (solutionContent && solutionContent.classList.contains('solution-content')) {
                    const isActive = solutionContent.classList.contains('active');
                    
                    if (isActive) {
                        solutionContent.classList.remove('active');
                        this.textContent = 'Show Solution';
                    } else {
                        solutionContent.classList.add('active');
                        this.textContent = 'Hide Solution';
                    }
                }
            });
        });
    });
})();

// ============================================
// Smooth Scroll for Anchor Links
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#' && href.length > 1) {
                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

// ============================================
// Code Block Copy Functionality (Optional Enhancement)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const codeBlocks = document.querySelectorAll('.code-block pre');
    
    codeBlocks.forEach(block => {
        // Add copy button
        const copyButton = document.createElement('button');
        copyButton.textContent = 'Copy';
        copyButton.className = 'copy-code-button';
        copyButton.style.cssText = `
            position: absolute;
            top: 0.5rem;
            right: 0.5rem;
            background: var(--accent-primary);
            color: white;
            border: none;
            padding: 0.4rem 0.8rem;
            border-radius: 4px;
            cursor: pointer;
            font-size: 0.75rem;
            font-weight: 500;
            transition: all 0.3s ease;
        `;
        
        const codeBlockParent = block.parentElement;
        if (codeBlockParent.classList.contains('code-block')) {
            codeBlockParent.style.position = 'relative';
            codeBlockParent.appendChild(copyButton);
            
            copyButton.addEventListener('click', function() {
                const codeText = block.textContent;
                navigator.clipboard.writeText(codeText).then(() => {
                    copyButton.textContent = 'Copied!';
                    copyButton.style.background = 'var(--success-color)';
                    
                    setTimeout(() => {
                        copyButton.textContent = 'Copy';
                        copyButton.style.background = 'var(--accent-primary)';
                    }, 2000);
                }).catch(err => {
                    console.error('Failed to copy code:', err);
                });
            });
        }
    });
});

// ============================================
// Progress Tracking (Visual Only)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Mark visited topics in localStorage
    const topicLinks = document.querySelectorAll('.topic-card');
    
    topicLinks.forEach(link => {
        const topicUrl = link.getAttribute('href');
        const visited = localStorage.getItem(`visited_${topicUrl}`);
        
        if (visited) {
            link.style.opacity = '0.7';
            link.style.position = 'relative';
            
            const checkmark = document.createElement('span');
            checkmark.textContent = '✓';
            checkmark.style.cssText = `
                position: absolute;
                top: 0.5rem;
                right: 0.5rem;
                background: var(--success-color);
                color: white;
                width: 24px;
                height: 24px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 0.75rem;
                font-weight: bold;
            `;
            link.appendChild(checkmark);
        }
        
        link.addEventListener('click', function() {
            localStorage.setItem(`visited_${topicUrl}`, 'true');
        });
    });
    
    // Mark current topic as visited
    const currentPath = window.location.pathname;
    if (currentPath.includes('topic-')) {
        localStorage.setItem(`visited_${currentPath}`, 'true');
    }
});

// ============================================
// Mobile Menu Toggle (if needed in future)
// ============================================
// This can be expanded if a mobile menu is added

// ============================================
// Lazy Loading for Images (if images are added)
// ============================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// Keyboard Navigation Support
// ============================================
document.addEventListener('keydown', function(e) {
    // Toggle theme with Ctrl/Cmd + Shift + T
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
        e.preventDefault();
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.click();
        }
    }
});

// ============================================
// Console Welcome Message
// ============================================
console.log('%c📚 Welcome to CodeMaster!', 'font-size: 20px; font-weight: bold; color: #4f46e5;');
console.log('%cHappy Learning! 🚀', 'font-size: 14px; color: #6366f1;');

