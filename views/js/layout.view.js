// View: renders the reusable site header, mobile menu, and footer into the DOM.
const LayoutView = {
    renderHeader(placeholder, brand, navItems) {
        if (!placeholder) {
            return null;
        }

        const header = document.createElement("header");
        header.classList.add("site-header");

        const inner = document.createElement("div");
        inner.classList.add("header-inner");
        header.appendChild(inner);

        const logo = document.createElement("a");
        logo.classList.add("brand");
        logo.href = brand.homeHref;

        const img = document.createElement("img");
        img.src = brand.logoSrc;
        img.alt = brand.logoAlt;
        logo.appendChild(img);
        inner.appendChild(logo);

        const menuButton = document.createElement("button");
        menuButton.type = "button";
        menuButton.classList.add("menu-toggle");
        menuButton.textContent = "\u2630";
        menuButton.setAttribute("aria-label", "Open navigation");
        menuButton.setAttribute("aria-expanded", "false");
        inner.appendChild(menuButton);

        const nav = document.createElement("nav");
        nav.setAttribute("aria-label", "Main navigation");
        nav.classList.add("site-nav");

        const list = document.createElement("ul");

        navItems.forEach((item) => {
            const li = document.createElement("li");
            const link = document.createElement("a");
            link.href = item.href;
            link.textContent = item.text;
            li.appendChild(link);
            list.appendChild(li);
        });

        nav.appendChild(list);
        inner.appendChild(nav);
        placeholder.appendChild(header);

        return { menuButton, nav };
    },

    renderFooter(placeholder, footerData) {
        if (!placeholder) {
            return;
        }

        const footer = document.createElement("footer");
        const inner = document.createElement("div");
        inner.classList.add("footer-inner");
        footer.appendChild(inner);

        const address = document.createElement("address");

        const locationLabel = document.createElement("strong");
        locationLabel.textContent = "Location: ";
        address.appendChild(locationLabel);
        address.appendChild(document.createTextNode(footerData.location));
        address.appendChild(document.createElement("br"));

        const phoneLabel = document.createElement("strong");
        phoneLabel.textContent = "Phone: ";
        const phoneLink = document.createElement("a");
        phoneLink.href = footerData.phoneHref;
        phoneLink.textContent = footerData.phoneText;
        address.appendChild(phoneLabel);
        address.appendChild(phoneLink);
        address.appendChild(document.createElement("br"));

        const emailLabel = document.createElement("strong");
        emailLabel.textContent = "Email: ";
        const emailLink = document.createElement("a");
        emailLink.href = footerData.emailHref;
        emailLink.textContent = footerData.emailText;
        address.appendChild(emailLabel);
        address.appendChild(emailLink);

        inner.appendChild(address);

        const footerLogo = document.createElement("img");
        footerLogo.src = footerData.logoSrc;
        footerLogo.alt = footerData.logoAlt;
        inner.appendChild(footerLogo);

        const fbrText = document.createElement("p");
        fbrText.classList.add("fbr");
        fbrText.textContent = footerData.registrationText;
        inner.appendChild(fbrText);

        placeholder.appendChild(footer);
    },

    toggleMenu(nav, menuButton) {
        nav.classList.toggle("open");
        const isOpen = nav.classList.contains("open");
        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    }
};
