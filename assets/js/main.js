document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuButton = document.getElementById('mobileMenuButton');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    const roastListForm = document.getElementById('roastListForm');

    function setMobileMenu(open) {
        if (!mobileMenu || !mobileMenuButton) {
            return;
        }

        mobileMenu.classList.toggle('hidden', !open);
        mobileMenuButton.setAttribute('aria-expanded', String(open));
        mobileMenuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    }

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            const isOpen = mobileMenuButton.getAttribute('aria-expanded') === 'true';
            setMobileMenu(!isOpen);
        });
    }

    mobileLinks.forEach((link) => {
        link.addEventListener('click', () => setMobileMenu(false));
    });

    if (roastListForm) {
        roastListForm.addEventListener('submit', (event) => {
            event.preventDefault();
        });
    }
});
