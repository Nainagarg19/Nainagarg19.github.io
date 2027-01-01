class ThemeToggle {
    constructor() {
        this.toggleSwitches = document.querySelectorAll('.toggle');
        this.toggleThumbs = document.querySelectorAll('.toggle-thumb');
        this.darkModeState = false;
        this.mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

        this.init();
    }

    init() {
        const savedTheme = localStorage.getItem('dark-theme');
        this.darkModeState = savedTheme === 'true';
        this.applyTheme(this.darkModeState);
        this.setupEventListeners();
        this.mediaQuery.addEventListener('change', this.handleSystemThemeChange.bind(this));
    }

    applyTheme(isDark) {
        document.documentElement.classList.toggle('dark', isDark);
        this.toggleThumbs.forEach(thumb => {
            thumb.classList.toggle('active', isDark);
        });
        this.darkModeState = isDark;
    }

    saveThemePreference(isDark) {
        localStorage.setItem('dark-theme', String(isDark));
    }

    toggleTheme() {
        this.darkModeState = !this.darkModeState;
        this.applyTheme(this.darkModeState);
        this.saveThemePreference(this.darkModeState);
    }

    handleSystemThemeChange() {
        this.toggleTheme();
    }

    setupEventListeners() {
        this.toggleSwitches.forEach(toggle => {
            toggle.addEventListener('change', () => this.toggleTheme());
        });

        window.addEventListener('keydown', (e) => {
            if (e.altKey && e.shiftKey && e.key === 'D') {
                this.toggleTheme();
            }
        });
    }
}

class Navigation {
    constructor() {
        this.menuButton = document.querySelector('#menu-button');
        this.dialog = document.querySelector('dialog');
        this.closeButton = document.querySelector('#close');
        this.sectionElements = [];
        this.observer = null;
        this.isScrolling = false;

        this.init();
    }

    init() {
        this.setupMobileMenu();
        this.setupSmoothScroll();
        this.setupIntersectionObserver();
        this.setupScrollListener();

        const currentId = this.getIdFromHash();
        this.scrollToSection(currentId, 'auto');
        this.setActiveLink(currentId);

        this.sectionElements = Array.from(document.querySelectorAll('section[id]'));

        window.addEventListener('hashchange', this.handleHashChange.bind(this));
    }

    setupMobileMenu() {
        this.menuButton?.addEventListener('click', () => {
            document.body.classList.add('no-scroll');
            this.dialog?.showModal();
        });

        this.closeButton?.addEventListener('click', () => {
            this.closeMobileMenu();
        });

        this.dialog?.addEventListener('click', (e) => {
            const link = e.target.closest('a[data-id]');
            if (link) {
                this.closeMobileMenu();
            }
        });
    }

    closeMobileMenu() {
        document.body.classList.remove('no-scroll');
        this.dialog?.close();
    }

    setupSmoothScroll() {
        document.addEventListener('click', (e) => {
            const target = e.target?.closest('a');
            if (!target) return;

            if (target.href.startsWith('mailto:') || target.href.startsWith('tel:')) return;

            const url = new URL(target.href, location.origin);

            if (url.origin !== location.origin) return;

            const sectionId = target.dataset.id;
            if (!sectionId) return;

            e.preventDefault();
            location.hash = url.hash;
            this.scrollToSection(sectionId, 'smooth');
            this.setActiveLink(sectionId || 'top');
            target.blur();
        });
    }

    setupIntersectionObserver() {
        if (this.observer) {
            this.observer.disconnect();
        }

        this.observer = new IntersectionObserver((entries) => {
            if (window.scrollY === 0) {
                this.setActiveLink(null);
                return;
            }

            let activeSection = null;
            let maxRatio = 0;

            for (const entry of entries) {
                if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
                    maxRatio = entry.intersectionRatio;
                    activeSection = entry.target.id;
                }
            }

            if (activeSection) {
                this.setActiveLink(activeSection);
            }
        }, {
            threshold: [0.15, 0.35, 0.5, 0.75, 0.9],
            rootMargin: '-45% 0px -55% 0px'
        });

        document.querySelectorAll('section[id]').forEach(section => {
            this.observer.observe(section);
        });
    }

    setupScrollListener() {
        window.addEventListener('scroll', () => {
            if (this.isScrolling) return;

            this.isScrolling = true;
            requestAnimationFrame(() => {
                this.updateActiveLinkByViewport();
                this.isScrolling = false;
            });
        });
    }

    updateActiveLinkByViewport() {
        if (window.scrollY === 0) {
            this.setActiveLink('top');
            return;
        }

        const viewportCenter = window.innerHeight * 0.35;
        let closestSection = 'top';
        let minDistance = Infinity;

        for (const section of this.sectionElements) {
            const rect = section.getBoundingClientRect();

            if (rect.bottom <= 0 || rect.top >= window.innerHeight) {
                continue;
            }

            const distance = Math.abs(rect.top - viewportCenter);
            if (distance < minDistance) {
                minDistance = distance;
                closestSection = section.id;
            }
        }

        this.setActiveLink(closestSection);
    }

    scrollToSection(sectionId, behavior = 'auto') {
        if (sectionId === 'top') {
            window.scrollTo({
                top: 0,
                behavior: behavior
            });
            return;
        }

        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({
                behavior: behavior,
                block: 'start'
            });
        }
    }

    setActiveLink(id) {
        const activeId = id && id !== 'top' ? id : 'top';
        const navbarLinks = document.querySelectorAll('#menu ul a[data-id]');

        navbarLinks.forEach(link => {
            const linkId = link.dataset.id || 'top';
            const isActive = linkId === activeId;

            link.classList.toggle('active', isActive);

            if (!isActive && document.activeElement === link) {
                link.blur();
            }
        });
    }

    getIdFromHash() {
        const hash = location.hash.slice(1);
        const cleanPath = hash.replace(/^\/|\/$/g, '');

        if (cleanPath === '' || cleanPath === 'index.html') return 'top';
        if (cleanPath === 'about-me') return 'about-me';
        if (cleanPath === 'projects') return 'projects';
        if (cleanPath === 'experience') return 'experience';

        return 'top';
    }

    handleHashChange() {
        const sectionId = this.getIdFromHash();
        this.scrollToSection(sectionId, 'auto');
        this.setActiveLink(sectionId);
    }
}

class StarField {
    constructor(canvas) {
        this.canvas = canvas;
        this.context = canvas?.getContext('2d');
        this.stars = [];
        this.mousePosition = { x: -1000, y: -1000 };

        this.SPACING = 18;
        this.starRadius = 1;
        this.influenceRadius = 80;
        this.starColor = '255, 255, 255';

        if (!this.context) {
            console.error('Unable to get 2D context from canvas');
            return;
        }

        this.init();
    }

    init() {
        this.canvasWidth = this.canvas.clientWidth;
        this.canvasHeight = this.canvas.clientHeight;

        this.resizeCanvas();
        this.initStars();
        this.drawStars();
        this.addEventListeners();
        this.observeThemeChanges();

        window.addEventListener('resize', this.handleResize.bind(this));
    }

    resizeCanvas() {
        this.canvas.width = this.canvasWidth;
        this.canvas.height = this.canvasHeight;
    }

    initStars() {
        this.stars = [];

        for (let x = -5; x < this.canvasWidth; x += this.SPACING) {
            for (let y = -5; y < this.canvasHeight; y += this.SPACING) {
                this.stars.push({
                    x: x,
                    y: y,
                    originalX: x,
                    originalY: y,
                    alpha: Math.random(),
                    speed: Math.random() * 0.005 + 0.002
                });
            }
        }
    }

    drawStars() {
        if (!this.context) return;

        this.context.clearRect(0, 0, this.canvasWidth, this.canvasHeight);

        this.stars.forEach(star => {
            const dx = this.mousePosition.x - star.x;
            const dy = this.mousePosition.y - star.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < this.influenceRadius) {
                const angle = Math.atan2(dy, dx);
                const force = (this.influenceRadius - distance) / this.influenceRadius;
                star.x = star.originalX - Math.cos(angle) * force * 20;
                star.y = star.originalY - Math.sin(angle) * force * 20;
            } else {
                star.x += (star.originalX - star.x) * 0.05;
                star.y += (star.originalY - star.y) * 0.05;
            }

            star.alpha += star.speed;
            if (star.alpha > 1 || star.alpha < 0) {
                star.speed = -star.speed;
            }

            this.context.fillStyle = `rgba(${this.starColor}, ${Math.abs(star.alpha)})`;
            this.context.beginPath();
            this.context.arc(star.x, star.y, this.starRadius, 0, Math.PI * 2);
            this.context.fill();
        });

        requestAnimationFrame(this.drawStars.bind(this));
    }

    addEventListeners() {
        const container = this.canvas.parentElement;

        container?.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mousePosition.x = e.clientX - rect.left;
            this.mousePosition.y = e.clientY - rect.top;
        });

        container?.addEventListener('mouseleave', () => {
            this.mousePosition.x = -1000;
            this.mousePosition.y = -1000;
        });
    }

    handleResize() {
        this.canvasWidth = this.canvas.clientWidth;
        this.canvasHeight = this.canvas.clientHeight;
        this.resizeCanvas();
        this.initStars();
    }

    observeThemeChanges() {
        this.updateStarColor();

        const observer = new MutationObserver(() => {
            this.updateStarColor();
        });

        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class']
        });
    }

    updateStarColor() {
        if (document.documentElement.classList.contains('dark')) {
            this.starColor = '0, 0, 0';
        } else {
            this.starColor = '255, 255, 255';
        }
    }
}

class GridAnimation {
    constructor(canvas) {
        this.canvas = canvas;
        this.context = canvas.getContext('2d');
        this.lines = [];
        this.size = 50;
        this.duration = 4000;
        this.startTime = 0;
        this.animationFrameId = 0;

        this.init();
    }

    init() {
        this.resizeCanvas();
        this.updateGridLines();

        window.addEventListener('resize', this.handleResize.bind(this));
    }

    handleResize() {
        this.resizeCanvas();
        this.play();
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.size = Math.floor(Math.min(this.canvas.width, this.canvas.height) / 20);
        this.updateGridLines();
    }

    updateGridLines() {
        if (!this.context) return;

        const width = this.canvas.width;
        const height = this.canvas.height;

        this.lines = [];

        for (let y = -5; y <= height; y += this.size) {
            const lineLeft = new AnimatedLine(this.context, 0, y, 0, y);
            lineLeft.animateTo({ x: width / 2 }, this.duration, Easing.easeInOutQuad);
            this.lines.push(lineLeft);

            const lineRight = new AnimatedLine(this.context, width, y, width, y);
            lineRight.animateTo({ x: width / 2 }, this.duration, Easing.easeInOutQuad);
            this.lines.push(lineRight);
        }

        for (let x = -5; x <= width; x += this.size) {
            const lineTop = new AnimatedLine(this.context, x, 0, x, 0);
            lineTop.animateTo({ y: height / 2 }, this.duration, Easing.easeInOutQuad);
            this.lines.push(lineTop);

            const lineBottom = new AnimatedLine(this.context, x, height, x, height);
            lineBottom.animateTo({ y: height / 2 }, this.duration, Easing.easeInOutQuad);
            this.lines.push(lineBottom);
        }
    }

    animate(timestamp) {
        const progress = Math.min(1, (timestamp - this.startTime) / this.duration);

        if (this.context) {
            this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);

            this.lines.forEach(line => {
                line.draw(progress);
            });
        }

        if (progress < 1) {
            this.animationFrameId = requestAnimationFrame(this.animate.bind(this));
        } else {
            this.animationFrameId = 0;
        }
    }

    play() {
        this.startTime = performance.now();
        this.animate(this.startTime);
    }
}

const Easing = {
    easeInOutQuad: (t, b, c, d) => {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }
};

class AnimatedLine {
    constructor(context, startX, startY, endX, endY) {
        this.context = context;
        this.startX = startX;
        this.startY = startY;
        this.endX = endX;
        this.endY = endY;
        this.animation = null;
    }

    animateTo(target, duration, easing) {
        this.animation = {
            target: target,
            duration: duration,
            easing: easing
        };
    }

    _getAnimatedProperty(property, progress, defaultValue) {
        if (this.animation?.target[property] !== undefined) {
            const change = this.animation.target[property] - defaultValue;
            return this.animation.easing(
                progress * this.animation.duration,
                defaultValue,
                change,
                this.animation.duration
            );
        }
        return defaultValue;
    }

    draw(progress) {
        const x = this._getAnimatedProperty('x', progress, this.startX);
        const y = this._getAnimatedProperty('y', progress, this.startY);

        this.context.beginPath();
        this.context.moveTo(this.startX, this.startY);
        this.context.lineTo(x, y);
        this.context.strokeStyle = 'rgba(128, 128, 128, 0.44)';
        this.context.stroke();
    }
}

function loadPortfolioContent() {
    if (!window.PORTFOLIO_CONFIG) {
        console.error('Portfolio configuration not found!');
        return;
    }

    const config = window.PORTFOLIO_CONFIG;

    // Update hero section
    const heroName = document.querySelector('#hero-name');
    if (heroName) heroName.textContent = config.name;

    const heroTitle = document.querySelector('#hero-title');
    if (heroTitle) heroTitle.textContent = config.title;

    const heroTagline = document.querySelector('#hero-tagline');
    if (heroTagline) heroTagline.textContent = config.tagline;

    const heroSpecialization = document.querySelector('#hero-specialization');
    if (heroSpecialization) heroSpecialization.textContent = config.specialization;

    // Update navigation menu items
    updateNavigation(config);

    // Update section headings
    updateSectionHeadings(config);

    // Update hero section button labels
    updateHeroButtons(config);

    // Update availability badge
    const availabilityBadge = document.querySelector('#availability-badge');
    if (availabilityBadge) {
        const badgeText = availabilityBadge.querySelector('span:last-child');
        if (badgeText) badgeText.textContent = config.ui.availableBadge;
        if (!config.availableForWork) {
            availabilityBadge.style.display = 'none';
        }
    }

    // Update About Me section
    const aboutGreeting = document.querySelector('#about-greeting');
    if (aboutGreeting) aboutGreeting.textContent = config.aboutMe.greeting;

    const aboutBio = document.querySelector('#about-bio');
    if (aboutBio) {
        aboutBio.innerHTML = config.aboutMe.bio;
        aboutBio.style.textAlign = 'justify';
    }

    const profileImage = document.querySelector('#profile-image');
    if (profileImage) {
        profileImage.src = config.aboutMe.profileImage;
        profileImage.alt = config.name;
    }

    // Update all links dynamically
    updateAllLinks(config);

    // Render experience timeline dynamically
    renderExperience(config.experience);

    // Render projects dynamically
    renderProjects(config.projects);

    // Update contact section button labels
    updateContactButtons(config);

    // Update contact section headings
    const contactHeadline = document.querySelector('#contact-headline');
    if (contactHeadline) contactHeadline.textContent = config.contact.headline;

    const contactSubheadline = document.querySelector('#contact-subheadline');
    if (contactSubheadline) contactSubheadline.textContent = config.contact.subheadline;

    // Update footer
    const footerName = document.querySelector('#footer-name');
    if (footerName) footerName.textContent = config.name;

    const footerCopyright = document.querySelector('#footer-copyright');
    if (footerCopyright) footerCopyright.textContent = `© ${config.footer.copyright}`;

    // Update page title and meta tags
    document.title = config.seo.title;

    // Helper function to update meta tags
    function updateMetaTag(selector, content) {
        const element = document.querySelector(selector);
        if (element) element.content = content;
    }

    // Update meta tags
    updateMetaTag('meta[name="description"]', config.seo.description);
    updateMetaTag('meta[name="author"]', config.seo.author);
    updateMetaTag('meta[name="apple-mobile-web-app-title"]', config.name);

    // Update Open Graph meta tags
    updateMetaTag('meta[property="og:url"]', config.links.website);
    updateMetaTag('meta[property="og:title"]', config.seo.title);
    updateMetaTag('meta[property="og:description"]', config.seo.description);
    updateMetaTag('meta[property="og:image"]', config.seo.ogImage);
    updateMetaTag('meta[property="og:image:alt"]', config.seo.ogImageAlt);
    updateMetaTag('meta[property="og:site_name"]', `Portfolio ${config.name}`);

    // Update Twitter Card meta tags
    updateMetaTag('meta[property="twitter:url"]', config.links.website);
    updateMetaTag('meta[property="twitter:title"]', config.seo.title);
    updateMetaTag('meta[property="twitter:description"]', config.seo.description);
    updateMetaTag('meta[property="twitter:image"]', config.seo.ogImage);
    updateMetaTag('meta[name="twitter:image:alt"]', config.seo.ogImageAlt);

    // Update JSON-LD structured data
    const jsonLdScript = document.querySelector('script[type="application/ld+json"]');
    if (jsonLdScript) {
        const structuredData = {
            "@context": "https://schema.org",
            "@type": "Person",
            "name": config.name,
            "url": config.links.website,
            "image": config.aboutMe.profileImage,
            "sameAs": [
                config.links.linkedin,
                config.links.github,
                config.links.leetcode
            ],
            "jobTitle": config.title
        };
        jsonLdScript.textContent = JSON.stringify(structuredData, null, 4);
    }
}

function updateHeroButtons(config) {
    const resumeBtn = document.querySelector('#hero-resume-btn');
    if (resumeBtn) resumeBtn.textContent = config.ui.downloadResume;

    const linkedInBtn = document.querySelector('#hero-linkedin-btn span');
    if (linkedInBtn) linkedInBtn.textContent = config.ui.linkedInButton;
}

function updateNavigation(config) {
    if (!config.navigation || !Array.isArray(config.navigation)) return;

    const activeNavItems = config.navigation
        .filter(item => item.isActive)
        .sort((a, b) => a.order - b.order);

    renderDesktopNavigation(activeNavItems);
    renderMobileNavigation(activeNavItems);
}

function renderDesktopNavigation(navItems) {
    const desktopNav = document.querySelector('.main-nav ul');
    if (!desktopNav) return;

    const themeToggle = desktopNav.querySelector('li:has(.theme-toggle-label)');
    desktopNav.innerHTML = '';

    navItems.forEach((item, index) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = item.href;
        a.dataset.id = item.id;
        a.textContent = item.label;
        if (index === 0) a.classList.add('active');
        li.appendChild(a);
        desktopNav.appendChild(li);
    });

    if (themeToggle) desktopNav.appendChild(themeToggle);
}

function renderMobileNavigation(navItems) {
    const mobileNav = document.querySelector('.mobile-menu nav');
    if (!mobileNav) return;

    const themeToggle = mobileNav.querySelector('div:has(.theme-toggle-label)');
    mobileNav.innerHTML = '';

    navItems.forEach(item => {
        const a = document.createElement('a');
        a.href = item.href;
        a.dataset.id = item.id;
        a.textContent = item.label + ' ';
        mobileNav.appendChild(a);
    });

    if (themeToggle) mobileNav.appendChild(themeToggle);
}

function updateSectionHeadings(config) {
    const aboutHeading = document.querySelector('.about > h2');
    if (aboutHeading) aboutHeading.textContent = config.sections.about;

    const experienceHeading = document.querySelector('.experience > h2 > span');
    if (experienceHeading) experienceHeading.textContent = config.sections.experience;

    const projectsHeading = document.querySelector('.projects > h2 > span');
    if (projectsHeading) projectsHeading.textContent = config.sections.projects;
}

function updateContactButtons(config) {
    const linkedInBtn = document.querySelector('.contact .btn.filled');
    if (linkedInBtn) linkedInBtn.textContent = config.ui.connectLinkedIn;

    const githubBtn = document.querySelector('.contact .btn:not(.filled) span');
    if (githubBtn) githubBtn.textContent = config.ui.githubButton;
}

// Centralized skill data lookup function
function getSkillData(skillName) {
    const skills = window.PORTFOLIO_CONFIG?.skills || {};

    // Exact match only (case-sensitive)
    if (skills[skillName]) {
        return skills[skillName];
    }

    // Default fallback for skills not in database
    return {
        name: skillName,
        class: `skill-${skillName.toLowerCase().replace(/\s+/g, '-')}`,
        badge: null,
        icon: null
    };
}

function renderExperience(experiences) {
    const timelineContainer = document.querySelector('.experience .timeline');
    if (!timelineContainer || !experiences?.length) return;

    timelineContainer.innerHTML = '';

    experiences.forEach(exp => {
        const timelineItem = document.createElement('div');
        timelineItem.className = `timeline-item ${exp.position}`;

        const timelineDate = document.createElement('div');
        timelineDate.className = 'timeline-date';
        timelineDate.textContent = exp.date;

        const timelineContent = document.createElement('div');
        timelineContent.className = 'timeline-content';

        const title = document.createElement('h3');
        title.textContent = exp.title;

        const company = document.createElement('h4');
        company.textContent = exp.company;

        // Bullet points from `highlights`; **text** is shown in bold
        const description = document.createElement('ul');
        description.className = 'timeline-highlights';
        (exp.highlights || [exp.description]).forEach(point => {
            const li = document.createElement('li');
            point.split('**').forEach((part, i) => {
                if (i % 2) {
                    const strong = document.createElement('strong');
                    strong.textContent = part;
                    li.appendChild(strong);
                } else {
                    li.append(part);
                }
            });
            description.appendChild(li);
        });

        const tagsDiv = document.createElement('div');
        tagsDiv.className = 'timeline-tags';
        exp.tags.forEach(tagName => {
            const skillData = getSkillData(tagName);
            const tagElement = document.createElement('span');
            tagElement.className = `timeline-tag ${skillData.class}`;

            // Add shield badge if available
            if (skillData.badge) {
                const img = document.createElement('img');
                img.src = skillData.badge;
                img.alt = skillData.name;
                img.style.height = '20px';
                img.style.margin = '1px';
                img.loading = 'lazy';
                tagElement.appendChild(img);
            } else {
                // Default text appearance
                tagElement.textContent = skillData.name;
            }

            tagsDiv.appendChild(tagElement);
        });

        timelineContent.appendChild(title);
        timelineContent.appendChild(company);
        timelineContent.appendChild(description);
        timelineContent.appendChild(tagsDiv);

        timelineItem.appendChild(timelineDate);
        timelineItem.appendChild(timelineContent);

        timelineContainer.appendChild(timelineItem);
    });
}

function updateAllLinks(config) {
    document.querySelectorAll('a[data-link]').forEach(link => {
        const linkType = link.getAttribute('data-link');

        switch (linkType) {
            case 'resume':
                link.href = config.links.resume;
                break;
            case 'github':
                link.href = config.links.github;
                break;
            case 'linkedin':
                link.href = config.links.linkedin;
                break;
            case 'leetcode':
                link.href = config.links.leetcode;
                break;
            case 'email':
                link.href = config.links.email;
                break;
            case 'website':
                link.href = config.links.website;
                break;
        }
    });

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && config.links.website) {
        canonical.href = config.links.website;
    }
}

function renderProjects(projects) {
    const projectsSection = document.querySelector('.projects');
    if (!projectsSection) return;

    const projectsHeading = projectsSection.querySelector('h2');
    if (!projectsHeading) return;

    projectsSection.querySelectorAll('.card-project').forEach(p => p.remove());

    projects.forEach(project => {
        const projectCard = createProjectCard(project);
        projectsSection.appendChild(projectCard);
    });
}

function createProjectCard(project) {
    const section = document.createElement('section');
    section.className = 'card-project';

    const imageDiv = document.createElement('div');
    const imageLink = document.createElement('a');
    imageLink.href = project.liveUrl || project.githubUrl;
    imageLink.rel = 'noopener noreferrer';
    imageLink.target = '_blank';
    imageLink.setAttribute('aria-label', `Preview: ${project.title}`);

    const img = document.createElement('img');
    img.alt = project.title;
    img.src = project.image;
    img.width = 434;
    img.height = 288;
    img.loading = 'lazy';

    imageLink.appendChild(img);
    imageDiv.appendChild(imageLink);

    // Create description container
    const descDiv = document.createElement('div');
    descDiv.className = 'description';

    // Title
    const h3 = document.createElement('h3');
    const titleLink = document.createElement('a');
    titleLink.href = project.githubUrl;
    titleLink.rel = 'noopener noreferrer';
    titleLink.target = '_blank';
    titleLink.textContent = project.title;
    h3.appendChild(titleLink);

    // Tags/Badges - Use unified timeline-tag styling
    const badgesDiv = document.createElement('div');
    badgesDiv.className = 'timeline-tags';

    project.tags.forEach(tagName => {
        const skillData = getSkillData(tagName);

        const badge = document.createElement('span');
        badge.className = `timeline-tag ${skillData.class}`;

        // Add shield badge if available
        if (skillData.badge) {
            const img = document.createElement('img');
            img.src = skillData.badge;
            img.alt = skillData.name;
            img.style.height = '20px';
            img.style.margin = '1px';
            img.loading = 'lazy';
            badge.appendChild(img);
        } else if (skillData.icon) {
            // Fallback to SVG icon - let CSS handle sizing
            const svg = document.createElement('svg');
            svg.setAttribute('data-icon', skillData.icon);
            svg.setAttribute('viewBox', '0 0 24 24');
            const use = document.createElement('use');
            use.setAttribute('href', `#ai:local:${skillData.icon}`);
            svg.appendChild(use);
            badge.appendChild(svg);
        }

        // Add text label if no badge or icon
        if (!skillData.badge && !skillData.icon) {
            badge.textContent = skillData.name;
        }

        badgesDiv.appendChild(badge);
    });

    // Description
    const p = document.createElement('p');
    p.textContent = project.description;

    // Links - Use unified timeline-tag styling
    const linksDiv = document.createElement('div');
    linksDiv.className = 'timeline-tags';

    // GitHub link
    const githubLink = document.createElement('a');
    githubLink.href = project.githubUrl;
    githubLink.rel = 'noopener noreferrer';
    githubLink.target = '_blank';
    githubLink.className = 'timeline-tag';
    githubLink.setAttribute('aria-label', `Code: ${project.title}`);
    githubLink.innerHTML = `
        <svg data-icon=github viewBox="0 0 24 25">
            <use href=#ai:local:github></use>
        </svg>
        Code
    `;

    // Live link (only if liveUrl is provided)
    linksDiv.appendChild(githubLink);
    if (project.liveUrl) {
        const liveLink = document.createElement('a');
        liveLink.href = project.liveUrl;
        liveLink.rel = 'noopener noreferrer';
        liveLink.target = '_blank';
        liveLink.className = 'timeline-tag';
        liveLink.setAttribute('aria-label', `Preview: ${project.title}`);
        liveLink.innerHTML = `
            <svg data-icon=link viewBox="0 0 24 25">
                <use href=#ai:local:link></use>
            </svg>
            Preview
        `;
        linksDiv.appendChild(liveLink);
    }

    // Assemble description div
    descDiv.appendChild(h3);
    descDiv.appendChild(badgesDiv);
    descDiv.appendChild(p);
    descDiv.appendChild(linksDiv);

    // Assemble project card
    section.appendChild(imageDiv);
    section.appendChild(descDiv);

    return section;
}

document.addEventListener('DOMContentLoaded', () => {
    loadPortfolioContent();

    const thumb = document.querySelector('.toggle-thumb');
    if (thumb) {
        const isDark = localStorage.getItem('dark-theme') === 'true';
        thumb.classList.toggle('active', isDark);
    }

    new ThemeToggle();
    new Navigation();

    const starsCanvas = document.querySelector('#stars');
    if (starsCanvas) {
        new StarField(starsCanvas);
    }

    const gridCanvas = document.querySelector('#grid');
    if (gridCanvas) {
        const grid = new GridAnimation(gridCanvas);

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    grid.play();
                    observer.unobserve(gridCanvas);
                }
            });
        }, {
            threshold: 0.5
        });

        observer.observe(gridCanvas);
    }

});

