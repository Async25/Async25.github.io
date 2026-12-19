// Experience Timeline with Fluid Transitions
class ExperienceManager {
    constructor() {
        this.experiences = [
            {
                date: '2026 - ?',
                title: 'Robomaster Contest',
                company: 'Team Work',
                description: '.'
            },
            {
                date: '2026 & 2027(in plan)',
                title: 'National Undergraduate Electronics Design Contest',
                company: 'Team Contest',
                description: '.'
            },
            {
                date: '2025 - 2029',
                title: 'Electronic Information Bachelor',
                company: 'University Live',
                description: 'Graduated with honors in Electronic Information Engineering. Specialized in Embedded Systems & Computer Vision.'
            }
        ];
        
        this.render();
        this.setupObserver();
        this.setupScrollAnimation();
    }
    
    render() {
        const container = document.querySelector('.experience-timeline');
        if (!container) return;
        
        container.innerHTML = this.experiences.map((exp, index) => `
            <div class="timeline-item" data-index="${index}">
                <div class="timeline-date">${exp.date}</div>
                <div class="timeline-content">
                    <h3 class="timeline-title">${exp.title}</h3>
                    <div class="timeline-company">${exp.company}</div>
                    <p class="timeline-description">${exp.description}</p>
                </div>
            </div>
        `).join('');
    }
    
    setupObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const index = parseInt(entry.target.dataset.index);
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, index * 150);
                }
            });
        }, { threshold: 0.2 });
        
        document.querySelectorAll('.timeline-item').forEach(item => {
            observer.observe(item);
        });
    }
    
    setupScrollAnimation() {
        const timeline = document.querySelector('.experience-timeline');
        if (!timeline) return;
        
        // Parallax effect on scroll
        window.addEventListener('scroll', () => {
            const rect = timeline.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const items = timeline.querySelectorAll('.timeline-item');
                items.forEach((item, index) => {
                    const itemRect = item.getBoundingClientRect();
                    const progress = (window.innerHeight - itemRect.top) / window.innerHeight;
                    
                    if (progress > 0 && progress < 1) {
                        // Subtle parallax
                        const offset = (1 - progress) * 20;
                        item.style.transform = `translateX(${offset}px)`;
                    }
                });
            }
        });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    new ExperienceManager();
});
