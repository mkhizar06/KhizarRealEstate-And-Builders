// Model: holds site-wide navigation, branding, and footer data.
const NavigationModel = {
    getBrand(root) {
        return {
            homeHref: root + "index.html",
            logoSrc: root + "assets/images/logo.jpg",
            logoAlt: "Khizar Real Estate & Builders Logo"
        };
    },

    getNavItems(root) {
        return [
            { text: "Home", href: root + "index.html" },
            { text: "About", href: root + "views/pages/about.html" },
            { text: "Services", href: root + "views/pages/services.html" },
            { text: "Projects", href: root + "views/pages/projects.html" },
            { text: "Contact", href: root + "views/pages/contact.html" },
            { text: "Process", href: root + "views/pages/process.html" }
        ];
    },

    getFooterData(root) {
        return {
            location: "Bahria Enclave, Islamabad",
            phoneText: "+92 332 7860000",
            phoneHref: "tel:+92 332 78600000",
            emailText: "info@khizarbuilders.pk",
            emailHref: "mailto:info@khizarbuilders.pk",
            logoSrc: root + "assets/images/logo.jpg",
            logoAlt: "Khizar Real Estate & Builders",
            registrationText: "FBR Registered"
        };
    }
};
