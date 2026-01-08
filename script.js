// ===== PAGE NAVIGATION ===== //
const navItems = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page');
const pageTitle = document.getElementById('pageTitle');

// Navigation between pages
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all items
        navItems.forEach(nav => nav.classList.remove('active'));
        
        // Add active class to clicked item
        item.classList.add('active');
        
        // Hide all pages
        pages.forEach(page => page.classList.remove('active'));
        
        // Get page name and show it
        const pageName = item.getAttribute('data-page');
        const page = document.getElementById(`${pageName}-page`);
        
        if (page) {
            page.classList.add('active');
            
            // Keep page title as Dashboard only
            pageTitle.textContent = 'Dashboard';
        }
        
        // Close sidebar on mobile
        if (window.innerWidth <= 768) {
            closeSidebar();
        }
    });
});

// ===== SIDEBAR TOGGLE ===== //
const hamburgerBtn = document.getElementById('hamburgerBtn');
const closeSidebarBtn = document.getElementById('closeSidebar');
const sidebar = document.querySelector('.sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');

hamburgerBtn.addEventListener('click', () => {
    sidebar.classList.add('active');
    sidebarOverlay.classList.add('active');
});

closeSidebarBtn.addEventListener('click', () => {
    closeSidebar();
});

sidebarOverlay.addEventListener('click', () => {
    closeSidebar();
});

function closeSidebar() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
}

// ===== DROPDOWN MENU ===== //
const userMenuToggle = document.getElementById('userMenuToggle');
const userDropdown = document.getElementById('userDropdown');

userMenuToggle.addEventListener('click', () => {
    userDropdown.classList.toggle('active');
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!document.querySelector('.user-menu').contains(e.target)) {
        userDropdown.classList.remove('active');
    }
});

// ===== TABLE SEARCH FUNCTIONALITY ===== //
function initializeTableSearch() {
    const searchInputs = document.querySelectorAll('.search-box-table input');
    
    searchInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const table = e.target.closest('.section-container').querySelector('.data-table');
            const rows = table.querySelectorAll('tbody tr');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(query) ? '' : 'none';
            });
        });
    });
}

initializeTableSearch();

// ===== FILTER FUNCTIONALITY ===== //
function initializeFilters() {
    const filterSelects = document.querySelectorAll('.filter-select');
    
    filterSelects.forEach(select => {
        select.addEventListener('change', (e) => {
            const filterValue = e.target.value;
            const table = e.target.closest('.section-container').querySelector('.data-table');
            const rows = table.querySelectorAll('tbody tr');
            
            rows.forEach(row => {
                let show = true;
                
                if (filterValue !== 'All Status') {
                    // For QR Logs page
                    if (filterValue === 'Genuine' || filterValue === 'Duplicate/Fraud') {
                        const statusCell = row.querySelector('[class*="status-badge"]');
                        if (statusCell) {
                            show = statusCell.textContent.trim() === filterValue;
                        }
                    } 
                    // For Brands and Products page
                    else {
                        const statusCell = row.querySelector('.status-badge');
                        if (statusCell) {
                            show = statusCell.textContent.trim() === filterValue;
                        }
                    }
                }
                
                row.style.display = show ? '' : 'none';
            });
        });
    });
}

initializeFilters();

// ===== BUTTON ACTIONS ===== //
const addButtons = document.querySelectorAll('.btn-primary');
const exportBtn = document.querySelector('.page-header .btn-primary');

addButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Get button text
        const buttonText = btn.textContent.trim();
        
        if (buttonText.includes('Add Brand')) {
            alert('Add Brand form would open here');
        } else if (buttonText.includes('Add Product')) {
            alert('Add Product form would open here');
        } else if (buttonText.includes('Export')) {
            alert('Export functionality would be triggered');
        } else if (buttonText.includes('Save Changes')) {
            alert('Settings saved successfully!');
        }
    });
});

// ===== MODAL/DETAIL VIEWS ===== //
const viewButtons = document.querySelectorAll('.btn-link');

viewButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Detailed view would open here');
    });
});

// ===== SETTINGS FORM VALIDATION ===== //
const settingsForm = document.querySelector('.settings-form');

if (settingsForm) {
    const inputs = settingsForm.querySelectorAll('input, select, textarea');
    let formChanged = false;
    
    inputs.forEach(input => {
        input.addEventListener('change', () => {
            formChanged = true;
        });
    });
}

// ===== NOTIFICATION CLICK ===== //
const notificationBtn = document.querySelector('.notification-btn');

notificationBtn.addEventListener('click', () => {
    alert('You have 3 new notifications');
});

// ===== RESPONSIVE ADJUSTMENTS ===== //
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
    }
});

// ===== ANIMATIONS ===== //
// Animate KPI cards on load
window.addEventListener('load', () => {
    const kpiCards = document.querySelectorAll('.kpi-card');
    
    kpiCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.animation = 'fadeIn 0.5s ease forwards';
        }, index * 100);
    });
});

// ===== KEYBOARD SHORTCUTS ===== //
document.addEventListener('keydown', (e) => {
    // Close sidebar with Escape key
    if (e.key === 'Escape' && sidebar.classList.contains('active')) {
        closeSidebar();
    }
    
    // Close dropdown with Escape key
    if (e.key === 'Escape' && userDropdown.classList.contains('active')) {
        userDropdown.classList.remove('active');
    }
});

// ===== THEME TOGGLE (Optional Enhancement) ===== //
// You can add a theme toggle here in the future

// ===== UTILITY FUNCTIONS ===== //
function formatDate(date) {
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

function formatTime(date) {
    return date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
}

// ===== CONSOLE FEEDBACK ===== //
console.log('%cCrypVeri Dashboard Initialized', 'color: #10b981; font-size: 16px; font-weight: bold;');
console.log('%cAll interactive features are ready!', 'color: #06b6d4; font-size: 12px;');
