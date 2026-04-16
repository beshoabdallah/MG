// script.js - Main JavaScript for the Myasthenia Gravis Web App

document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    initSearch();
    initForms();
    initSegmentedControls();
    initModals();
});

/**
 * Segmented Controls (Used in AI Analysis)
 */
function initSegmentedControls() {
    document.querySelectorAll('.segmented-wrap').forEach(wrap => {
        const btns = wrap.querySelectorAll('.seg-btn');
        btns.forEach(btn => {
            btn.addEventListener('click', () => {
                btns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    });
}

/**
 * Modal Handling (Doctor Dashboard & Messages)
 */
function initModals() {
    // Note Modal in Doctor Dashboard
    window.toggleModal = function(name) {
        const modal = document.getElementById('noteModal');
        if (!modal) return;
        if (name) {
            const nameSpan = document.getElementById('patientName');
            if (nameSpan) nameSpan.innerText = name;
        }
        modal.classList.toggle('open');
    };

    // Close on overlay click
    const noteModal = document.getElementById('noteModal');
    if (noteModal) {
        noteModal.addEventListener('click', (e) => {
            if (e.target === noteModal) noteModal.classList.remove('open');
        });
    }

    // Doctor Messages Panel in Patient Home
    window.toggleMessages = function(e) {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        const overlay = document.getElementById('msgOverlay');
        if (overlay) overlay.classList.toggle('open');
    };

    window.closeMessages = function(e) {
        const overlay = document.getElementById('msgOverlay');
        if (overlay && e.target === overlay) {
            overlay.classList.remove('open');
        }
    };
}

/**
 * Tab Filtering (Doctor Dashboard)
 */
function initTabs() {
    const tabs = document.querySelectorAll('.tab, .tab-item');
    const cards = document.querySelectorAll('.patient-card, .patient-box-premium');

    if (tabs.length === 0) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            if (tab.getAttribute('href') === '#') e.preventDefault();
            
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const filter = tab.textContent.trim().toLowerCase();
            
            cards.forEach(card => {
                const badge = card.querySelector('.badge, .status-badge');
                if (!badge) return;
                
                const badgeText = badge.textContent.trim().toLowerCase();
                
                if (filter === 'all cases') {
                    card.style.display = 'flex';
                } else if (badgeText.includes(filter)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

/**
 * Search Logic (Dashboard & Follow-Up)
 */
function initSearch() {
    const searchInputs = document.querySelectorAll('.search-bar input, .search-input-premium, .search-input');
    const cards = document.querySelectorAll('.patient-card, .patient-box-premium, .premium-doc-card');

    searchInputs.forEach(input => {
        input.addEventListener('keyup', (e) => {
            const term = e.target.value.toLowerCase();
            
            cards.forEach(card => {
                const text = card.innerText.toLowerCase();
                if (text.includes(term)) {
                    // Check original display type
                    if (card.classList.contains('premium-doc-card') || card.classList.contains('patient-box-premium')) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'block';
                    }
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

/**
 * Form Submission Handling
 */
function initForms() {
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn && !submitBtn.disabled) {
                e.preventDefault();
                const originalContent = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Processing...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    form.submit();
                }, 800);
            }
        });
    });
}
