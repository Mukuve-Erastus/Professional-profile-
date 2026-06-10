class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('theme-toggle');
        this.currentTheme = localStorage.getItem('theme') || 'light';
        
        this.init();
    }
    
    init() {
        
        this.setTheme(this.currentTheme);
        
        
        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
        
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 't' || e.key === 'T') {
                this.toggleTheme();
            }
        });
    }
    
    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.currentTheme = theme;
        localStorage.setItem('theme', theme);
        
        this.updateButtonState();
        
        document.body.classList.add('theme-transitioning');
        
        setTimeout(() => {
            document.body.classList.remove('theme-transitioning');
        }, 300);
    }
    
    toggleTheme() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
        
        this.themeToggle.style.transform = 'scale(0.9)';
        setTimeout(() => {
            this.themeToggle.style.transform = 'scale(1)';
        }, 150);
    }
    
    updateButtonState() {
 
    }
}


document.addEventListener('DOMContentLoaded', () => {
    new ThemeManager();
});


document.addEventListener('DOMContentLoaded', () => {
    
    const style = document.createElement('style');
    style.textContent = `
        .theme-transitioning * {
            transition: background-color 0.3s ease, 
                        color 0.3s ease, 
                        border-color 0.3s ease, 
                        box-shadow 0.3s ease !important;
        }
        
        /* Ensure smooth transitions for specific elements */
        .profile-image,
        .theme-toggle,
        .about-section,
        .hobbies-section,
        .footer-content {
            transition: all 0.3s ease !important;
        }
    `;
    document.head.appendChild(style);
});
