// Shared site footer: edit FOOTER_CONFIG here once to update the footer across all pages.
(function () {
    const FOOTER_CONFIG = {
        orgName: 'Centre for Research and Development Studies',
        description: 'Creating sustainable impact across rural communities from Kothapet, Hyderabad, Telangana.',
        logoPath: 'assets/images/crds-edited.png',
        address: 'H.no 1-2-85/1, Pranava Jyothi Classic, Kothapet Main Road, Kothapet, Hyderabad, Telangana 500035. Dist: Rangareddy, India.',
        phones: ['+91-9494586964', '+91-8370451343'],
        email: 'executivedirectorcrds@gmail.com',
        copyright: '© 2026 Centre for Research and Development Studies',
        pages: [
            { label: 'Home', href: 'index.html' },
            { label: 'About us', href: 'pages/about.html' },
            { label: 'Focus Area', href: 'pages/focus-area.html' },
            { label: 'Projects', href: 'pages/projects.html' },
            { label: 'Resources', href: 'pages/resources.html' },
            { label: 'News & Events', href: 'pages/news-events.html' },
            { label: 'Contact', href: 'pages/contact.html' },
            { label: 'Donate Now', href: 'pages/donate.html' }
        ],
        bottomLinks: [
            { label: 'Security Policy', href: 'security-policy.html' }
        ]
    };

    const footer = document.getElementById('site-footer');
    if (!footer) return;

    const root = footer.dataset.root || '';

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function createLink(href, text) {
        const a = document.createElement('a');
        a.href = href;
        a.textContent = text;
        return a;
    }

    function createIcon(iconClass) {
        const icon = el('i', iconClass);
        icon.setAttribute('aria-hidden', 'true');
        return icon;
    }

    const container = el('div', 'container');
    const content = el('div', 'footer-content');

    // Brand column
    const brandSection = el('div', 'footer-section');
    const logoWrap = el('div', 'footer-logo');
    const logoImg = el('img', 'footer-logo-img');
    logoImg.src = root + FOOTER_CONFIG.logoPath;
    logoImg.alt = '';
    logoWrap.appendChild(logoImg);
    logoWrap.appendChild(el('span', 'footer-logo-text', FOOTER_CONFIG.orgName));
    brandSection.appendChild(logoWrap);
    brandSection.appendChild(el('p', 'footer-description', FOOTER_CONFIG.description));
    content.appendChild(brandSection);

    // Pages column
    const pagesSection = el('div', 'footer-section');
    pagesSection.appendChild(el('h3', 'footer-title', 'Pages'));
    const pagesList = el('ul', 'footer-links');
    FOOTER_CONFIG.pages.forEach(function (page) {
        const li = document.createElement('li');
        li.appendChild(createLink(root + page.href, page.label));
        pagesList.appendChild(li);
    });
    pagesSection.appendChild(pagesList);
    content.appendChild(pagesSection);

    // Contact column
    const contactSection = el('div', 'footer-section');
    contactSection.appendChild(el('h3', 'footer-title', 'Contact'));
    const contactInfo = el('div', 'contact-info');

    const addressItem = el('div', 'contact-item contact-item-top');
    addressItem.appendChild(createIcon('fas fa-map-marker-alt'));
    addressItem.appendChild(el('span', '', FOOTER_CONFIG.address));
    contactInfo.appendChild(addressItem);

    const phoneItem = el('div', 'contact-item');
    phoneItem.appendChild(createIcon('fas fa-phone'));
    const phoneSpan = document.createElement('span');
    FOOTER_CONFIG.phones.forEach(function (phone, index) {
        if (index > 0) phoneSpan.appendChild(document.createElement('br'));
        phoneSpan.appendChild(createLink('tel:' + phone.replace(/[^+\d]/g, ''), phone));
    });
    phoneItem.appendChild(phoneSpan);
    contactInfo.appendChild(phoneItem);

    const emailItem = el('div', 'contact-item');
    emailItem.appendChild(createIcon('fas fa-envelope'));
    const emailSpan = document.createElement('span');
    emailSpan.appendChild(createLink('mailto:' + FOOTER_CONFIG.email, FOOTER_CONFIG.email));
    emailItem.appendChild(emailSpan);
    contactInfo.appendChild(emailItem);

    contactSection.appendChild(contactInfo);
    content.appendChild(contactSection);

    // Bottom bar
    const bottom = el('div', 'footer-bottom');
    bottom.appendChild(el('p', 'copyright', FOOTER_CONFIG.copyright));
    const bottomLinks = el('div', 'footer-bottom-links');
    FOOTER_CONFIG.bottomLinks.forEach(function (item) {
        bottomLinks.appendChild(createLink(root + item.href, item.label));
    });
    bottom.appendChild(bottomLinks);

    container.appendChild(content);
    container.appendChild(bottom);
    footer.replaceChildren(container);
})();
