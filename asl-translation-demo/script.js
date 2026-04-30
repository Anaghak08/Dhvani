// ============= INTERSECTION OBSERVER FOR SCROLL ANIMATIONS =============
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target.classList.contains('feature-card')) {
                entry.target.classList.add('stagger-in');
            }
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all feature cards
document.querySelectorAll('.feature-card').forEach(card => {
    observer.observe(card);
});

// ============= SKELETON ANIMATION ENHANCEMENT =============
const animateSkeletons = () => {
    const keypointElements = document.querySelectorAll('.keypoint');
    
    keypointElements.forEach(point => {
        // Add subtle pulse effect
        point.style.animation = `
            keyPointPulse 1.5s ease-in-out infinite
        `;
    });
};

// Inject animation keyframes
const style = document.createElement('style');
style.innerHTML = `
    @keyframes keyPointPulse {
        0%, 100% { r: 5px; filter: drop-shadow(0 0 4px #00d9ff); }
        50% { r: 7px; filter: drop-shadow(0 0 8px #00d9ff); }
    }
    
    @keyframes connectionFlow {
        0% { stroke-dashoffset: 1000; }
        100% { stroke-dashoffset: 0; }
    }
`;
document.head.appendChild(style);

// Apply animations
animateSkeletons();

// ============= EMOTION BADGE ROTATION =============
const emotionBadge = document.querySelector('.emotion-badge');
if (emotionBadge) {
    const emotions = [
        { emoji: '😊', text: 'Excited' },
        { emoji: '😐', text: 'Neutral' },
        { emoji: '😠', text: 'Frustrated' },
        { emoji: '😢', text: 'Sad' },
        { emoji: '😮', text: 'Surprised' }
    ];
    
    let currentEmotionIndex = 0;
    
    const updateEmotion = () => {
        const emotion = emotions[currentEmotionIndex];
        const emoji = emotionBadge.querySelector('.emotion-icon');
        const text = emotionBadge.querySelector('.emotion-text');
        
        emoji.textContent = emotion.emoji;
        text.textContent = emotion.text;
        
        currentEmotionIndex = (currentEmotionIndex + 1) % emotions.length;
    };
    
    // Change emotion every 4 seconds
    setInterval(updateEmotion, 4000);
}

// ============= OUTPUT TEXT ANIMATION =============
const animateOutputText = () => {
    const outputContent = document.querySelector('.output-content');
    if (!outputContent) return;
    
    const textVariations = [
        'I <span class="ai-modified">really</span> love the <span class="ai-modified">natural beauty</span> of this <span class="ai-modified">beautiful</span> landscape.',
        'The <span class="ai-modified">quick</span> brown fox <span class="ai-modified">jumps</span> over the lazy dog.',
        'She <span class="ai-modified">genuinely</span> appreciated the <span class="ai-modified">thoughtful</span> gesture from her friends.'
    ];
    
    let currentVariation = 0;
    
    const updateText = () => {
        const p = outputContent.querySelector('.translated-text');
        p.style.opacity = '0.5';
        
        setTimeout(() => {
            p.innerHTML = textVariations[currentVariation];
            p.style.transition = 'opacity 0.3s ease';
            p.style.opacity = '1';
            currentVariation = (currentVariation + 1) % textVariations.length;
        }, 150);
    };
    
    // Change translation every 5 seconds
    setInterval(updateText, 5000);
};

animateOutputText();

// ============= SMOOTH SCROLL BEHAVIOR =============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ============= PARALLAX EFFECT (SUBTLE) =============
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Grid animation
    const grid = document.querySelector('.animated-grid');
    if (grid) {
        grid.style.transform = `translate(${scrolled * 0.5}px, ${scrolled * 0.5}px)`;
    }
    
    // Mesh float effect
    const mesh = document.querySelector('.animated-mesh');
    if (mesh) {
        mesh.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
});

// ============= PERFORMANCE METRICS ANIMATION =============
const animateMetrics = () => {
    const metaValues = document.querySelectorAll('.metric-value');
    
    const metrics = [
        { element: 0, min: 91, max: 98, unit: '%', label: 'Confidence' },
        { element: 1, min: 45, max: 65, unit: 'ms', label: 'Processing' }
    ];
    
    metrics.forEach(metric => {
        const el = metaValues[metric.element];
        if (!el) return;
        
        const updateMetric = () => {
            const value = Math.floor(Math.random() * (metric.max - metric.min + 1)) + metric.min;
            el.textContent = value + metric.unit;
            el.style.animation = 'metricUpdate 0.3s ease';
        };
        
        setInterval(updateMetric, 3000);
    });
};

// Add metric update animation
const metricStyle = document.createElement('style');
metricStyle.innerHTML = `
    @keyframes metricUpdate {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); color: #00ffff; }
        100% { transform: scale(1); color: #00d9ff; }
    }
`;
document.head.appendChild(metricStyle);

animateMetrics();

// ============= HERO CTA HOVER STATE =============
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('mouseenter', () => {
        ctaButton.style.boxShadow = '0 0 40px rgba(0, 217, 255, 0.8), 0 0 60px rgba(0, 180, 204, 0.5)';
    });
    
    ctaButton.addEventListener('mouseleave', () => {
        ctaButton.style.boxShadow = '0 0 20px rgba(0, 217, 255, 0.5)';
    });
}

// ============= FEATURE CARD INTERACTIVE GLOW =============
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 0 30px rgba(0, 217, 255, 0.3), inset 0 0 30px rgba(0, 217, 255, 0.05)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = 'none';
    });
});

// ============= HAND SKELETON RANDOMIZATION =============
const randomizeHandPosition = () => {
    const hands = document.querySelectorAll('.hand');
    
    hands.forEach(hand => {
        // Vary animation duration for more natural movement
        const duration = Math.random() * 2 + 2.5; // 2.5-4.5 seconds
        hand.style.animationDuration = duration + 's';
    });
};

randomizeHandPosition();

// ============= WINDOW LOAD EVENT =============
window.addEventListener('load', () => {
    console.log('ASL Translation Demo loaded successfully');
    
    // Trigger initial animations
    document.querySelectorAll('.feature-card').forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('stagger-in');
        }, index * 100);
    });
});

// ============= DARK MODE DETECTION & RESPECT =============
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.body.classList.add('dark-mode-enabled');
}

// Listen for changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (e.matches) {
        document.body.classList.add('dark-mode-enabled');
    } else {
        document.body.classList.remove('dark-mode-enabled');
    }
});