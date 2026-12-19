// Four compact horizontal skill rows.
class SkillsManager {
    constructor() {
        this.skills = [
            { name: 'Microcontroller Development', category: 'MCU', level: 75, icon: '⚡', tags: ['C/MicroPython', 'STM32/ESP32/MSPM0', 'PID/Kalman'] },
            { name: 'Host Computer Development', category: 'SBC', level: 50, icon: '⚙', tags: ['C++/Python', 'RK3576/Jeton', 'OpenCV/ROS2'] },
            { name: 'PCB Design', category: 'Hardware', level: 25, icon: '☁', tags: ['EasyEDA', 'Schchematic/Layout'] },
            { name: 'Modeling & <br> 3D Printing', category: 'Additive Manufacturing', level: 15, icon: '🧠', tags: ['Solidworks/SketchUp', 'Bambu Lab'] }
        ];
        this.render();
        this.setupObserver();
    }

    render() {
        const container = document.querySelector('.skills-grid');
        if (!container) return;
        container.innerHTML = this.skills.map((skill, index) => `
            <article class="skill-card" data-index="${index}">
                <div class="skill-icon" aria-hidden="true">${skill.icon}</div>
                <div>
                    <div class="skill-name">${skill.name}</div>
                    <div class="skill-category">${skill.category}</div>
                </div>
                <div class="skill-level" aria-label="熟练度 ${skill.level}%">
                    <div class="level-bar"><div class="level-fill" style="--level-width:${skill.level}%"></div></div>
                </div>
                <div class="skill-tags">${skill.tags.map(tag => `<span class="skill-tag">${tag}</span>`).join('')}</div>
            </article>
        `).join('');
    }

    setupObserver() {
        const observer = new IntersectionObserver(entries => entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        }), { threshold: 0.1 });
        document.querySelectorAll('.skill-card').forEach(card => observer.observe(card));
    }
}

document.addEventListener('DOMContentLoaded', () => { window.skillsManager = new SkillsManager(); });
