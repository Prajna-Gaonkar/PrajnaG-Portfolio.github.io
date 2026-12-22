/**
 * ============================================================================
 * DATA ANALYTICS DASHBOARDS SHOWCASE - 3D HORIZONTAL STACKED CAROUSEL
 * ============================================================================
 * 
 * Manages the interactive 3D horizontal layered-card carousel:
 * - Reads projects from window.DASHBOARDS_DATA (dashboards-data.js)
 * - Renders sleek empty-state placeholder when array is empty (Rule 5 & Rule 12)
 * - Implements 3D plate-stack perspective, wrapping cycles, touch swipes & keyboard nav
 */

(function () {
    'use strict';

    // State
    let currentIndex = 0;
    let projects = [];
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;

    // DOM Elements
    let sectionEl = null;
    let stageEl = null;
    let prevBtn = null;
    let nextBtn = null;
    let paginationEl = null;

    /**
     * Initialize the dashboard showcase component
     */
    function initDashboards() {
        sectionEl = document.getElementById('dashboards');
        if (!sectionEl) return;

        stageEl = sectionEl.querySelector('.dash-stage');
        prevBtn = sectionEl.querySelector('.dash-nav-btn.prev');
        nextBtn = sectionEl.querySelector('.dash-nav-btn.next');
        paginationEl = sectionEl.querySelector('.dash-pagination');

        // Fetch data from config file
        projects = Array.isArray(window.DASHBOARDS_DATA) ? window.DASHBOARDS_DATA : [];

        // If no projects supplied, render the clean placeholder state
        if (projects.length === 0) {
            renderEmptyState();
            return;
        }

        // Render cards and pagination
        renderCards();
        renderPagination();
        bindEvents();
        updateStack();
    }

    /**
     * Render the clean, professional placeholder state when DASHBOARDS_DATA is empty
     */
    function renderEmptyState() {
        if (!stageEl) return;

        // Hide navigation arrows and pagination
        if (prevBtn) prevBtn.style.display = 'none';
        if (nextBtn) nextBtn.style.display = 'none';
        if (paginationEl) paginationEl.style.display = 'none';

        // Adjust stage height for empty state
        stageEl.style.height = 'auto';
        stageEl.innerHTML = `
            <div class="dash-empty-state">
                <div class="dash-empty-icon">
                    <i class="fas fa-layer-group"></i>
                </div>
                <h3 class="dash-empty-title">Your Dashboards Will Appear Here Once Configured</h3>
                <p class="dash-empty-text">
                    The 3D horizontal stacked-card showcase is ready. You can easily add your Power BI, SQL, or Excel dashboards in 
                    <code>dashboards-data.js</code>.
                </p>
                <div class="dash-config-guide">
                    <div class="dash-config-guide-header">
                        <i class="fas fa-sliders-h"></i> Quick Setup in <code>dashboards-data.js</code>
                    </div>
                    <ul class="dash-config-steps">
                        <li>
                            <span class="dash-step-num">1</span>
                            <span>Add screenshot image to project</span>
                        </li>
                        <li>
                            <span class="dash-step-num">2</span>
                            <span>Specify <code>title</code> and business analysis <code>description</code></span>
                        </li>
                        <li>
                            <span class="dash-step-num">3</span>
                            <span>List <code>tools</code> (e.g. Power BI, DAX, SQL, Excel)</span>
                        </li>
                        <li>
                            <span class="dash-step-num">4</span>
                            <span>Provide your GitHub repository or live report <code>projectUrl</code></span>
                        </li>
                    </ul>
                </div>
            </div>
        `;
    }

    /**
     * Render dashboard project cards
     */
    function renderCards() {
        if (!stageEl) return;
        stageEl.innerHTML = '';

        projects.forEach((project, index) => {
            const card = document.createElement('div');
            card.className = 'dash-card is-hidden';
            card.dataset.index = index;
            card.setAttribute('role', 'group');
            card.setAttribute('aria-roledescription', 'slide');
            card.setAttribute('aria-label', `${index + 1} of ${projects.length}: ${project.title || 'Dashboard'}`);

            // Primary tool badge
            const primaryTool = (project.tools && project.tools[0]) ? project.tools[0] : 'Analytics';

            // Preview image or fallback
            const hasImage = Boolean(project.image && project.image.trim() !== '');
            const imageHtml = hasImage ? `
                <img src="${escapeHtml(project.image)}" 
                     alt="${escapeHtml(project.title)} Preview" 
                     class="dash-card-img" 
                     loading="lazy"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\'dash-preview-fallback\\'><i class=\\'fas fa-chart-line\\'></i><span>${escapeHtml(primaryTool)}</span></div>';" />
            ` : `
                <div class="dash-preview-fallback">
                    <i class="fas fa-chart-line"></i>
                    <span>${escapeHtml(primaryTool)}</span>
                </div>
            `;

            // Tech tags
            const tagsHtml = Array.isArray(project.tools)
                ? project.tools.map(tool => `<span class="dash-tag">${escapeHtml(tool)}</span>`).join('')
                : '';

            // Destination link
            const projectUrl = project.projectUrl ? escapeHtml(project.projectUrl) : '#';
            const linkLabel = project.linkLabel || 'View Project ↗';

            card.innerHTML = `
                <div class="dash-card-preview">
                    <span class="dash-badge">
                        <span class="dash-badge-dot"></span>
                        ${escapeHtml(primaryTool)}
                    </span>
                    ${imageHtml}
                    <div class="dash-preview-overlay"></div>
                </div>
                <div class="dash-card-body">
                    <div class="dash-card-main">
                        <h3 class="dash-card-title">${escapeHtml(project.title || 'Untitled Dashboard')}</h3>
                        <p class="dash-card-desc">${escapeHtml(project.description || '')}</p>
                        <div class="dash-card-tags">
                            ${tagsHtml}
                        </div>
                    </div>
                    <div class="dash-card-footer">
                        <a href="${projectUrl}" 
                           target="_blank" 
                           rel="noopener noreferrer" 
                           class="dash-link" 
                           tabindex="0"
                           aria-label="View ${escapeHtml(project.title || 'project')} details">
                            <span>${escapeHtml(linkLabel)}</span>
                            <i class="fas fa-arrow-up-right-from-square"></i>
                        </a>
                    </div>
                </div>
            `;

            // Click on side card jumps to that card
            card.addEventListener('click', (e) => {
                // If user clicked the external link directly, allow navigation
                if (e.target.closest('.dash-link')) {
                    return;
                }
                const cardIndex = parseInt(card.dataset.index, 10);
                if (cardIndex !== currentIndex) {
                    goToIndex(cardIndex);
                }
            });

            stageEl.appendChild(card);
        });
    }

    /**
     * Render pagination indicators
     */
    function renderPagination() {
        if (!paginationEl) return;
        paginationEl.innerHTML = '';

        if (projects.length <= 1) {
            paginationEl.style.display = 'none';
            return;
        }

        projects.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = `dash-dot ${index === currentIndex ? 'is-active' : ''}`;
            dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
            dot.dataset.index = index;
            dot.addEventListener('click', () => goToIndex(index));
            paginationEl.appendChild(dot);
        });
    }

    /**
     * Update 3D Stack positions, classes, and pagination
     */
    function updateStack() {
        const cards = stageEl.querySelectorAll('.dash-card');
        const total = cards.length;
        if (total === 0) return;

        cards.forEach((card) => {
            const cardIndex = parseInt(card.dataset.index, 10);
            
            // Calculate shortest cyclic offset
            let offset = cardIndex - currentIndex;
            while (offset > total / 2) offset -= total;
            while (offset < -total / 2) offset += total;

            // Remove all positioning classes
            card.classList.remove('is-active', 'is-prev-1', 'is-next-1', 'is-prev-2', 'is-next-2', 'is-hidden');

            if (offset === 0) {
                card.classList.add('is-active');
                card.setAttribute('aria-hidden', 'false');
                card.tabIndex = 0;
            } else if (offset === -1) {
                card.classList.add('is-prev-1');
                card.setAttribute('aria-hidden', 'true');
                card.tabIndex = -1;
            } else if (offset === 1) {
                card.classList.add('is-next-1');
                card.setAttribute('aria-hidden', 'true');
                card.tabIndex = -1;
            } else if (offset === -2) {
                card.classList.add('is-prev-2');
                card.setAttribute('aria-hidden', 'true');
                card.tabIndex = -1;
            } else if (offset === 2) {
                card.classList.add('is-next-2');
                card.setAttribute('aria-hidden', 'true');
                card.tabIndex = -1;
            } else {
                card.classList.add('is-hidden');
                card.setAttribute('aria-hidden', 'true');
                card.tabIndex = -1;
            }
        });

        // Update pagination dots
        if (paginationEl) {
            const dots = paginationEl.querySelectorAll('.dash-dot');
            dots.forEach((dot, index) => {
                if (index === currentIndex) {
                    dot.classList.add('is-active');
                    dot.setAttribute('aria-current', 'true');
                } else {
                    dot.classList.remove('is-active');
                    dot.removeAttribute('aria-current');
                }
            });
        }
    }

    /**
     * Navigate to specific index
     */
    function goToIndex(newIndex) {
        if (projects.length === 0) return;
        currentIndex = ((newIndex % projects.length) + projects.length) % projects.length;
        updateStack();
    }

    /**
     * Move to next card
     */
    function nextSlide() {
        goToIndex(currentIndex + 1);
    }

    /**
     * Move to previous card
     */
    function prevSlide() {
        goToIndex(currentIndex - 1);
    }

    /**
     * Bind event listeners for arrows, keyboard, and touch swipe
     */
    function bindEvents() {
        if (prevBtn) {
            prevBtn.addEventListener('click', prevSlide);
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', nextSlide);
        }

        // Keyboard navigation
        sectionEl.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                prevSlide();
            } else if (e.key === 'ArrowRight') {
                nextSlide();
            }
        });

        // Touch swipe support
        if (stageEl) {
            stageEl.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
                touchStartY = e.changedTouches[0].screenY;
            }, { passive: true });

            stageEl.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                touchEndY = e.changedTouches[0].screenY;
                handleSwipe();
            }, { passive: true });
        }
    }

    /**
     * Calculate touch swipe direction
     */
    function handleSwipe() {
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        const threshold = 45;

        // Ensure horizontal swipe is dominant
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > threshold) {
            if (deltaX < 0) {
                nextSlide(); // Swiped left -> next
            } else {
                prevSlide(); // Swiped right -> prev
            }
        }
    }

    /**
     * Helper to escape HTML characters
     */
    function escapeHtml(str) {
        if (typeof str !== 'string') return '';
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initDashboards);
    } else {
        initDashboards();
    }

    // Expose public API on window for testing or runtime reloads
    window.DashboardCarousel = {
        init: initDashboards,
        next: nextSlide,
        prev: prevSlide,
        goTo: goToIndex,
        reload: function(newData) {
            if (Array.isArray(newData)) {
                window.DASHBOARDS_DATA = newData;
                projects = newData;
            }
            initDashboards();
        }
    };
})();
