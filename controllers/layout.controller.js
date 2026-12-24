// Controller: coordinates NavigationModel and LayoutView for the shared header, nav menu, and footer.
const LayoutController = {
    init() {
        const root = document.body.dataset.root || "./";
        const headerPlaceholder = document.getElementById("header-placeholder");
        const footerPlaceholder = document.getElementById("footer-placeholder");

        const brand = NavigationModel.getBrand(root);
        const navItems = NavigationModel.getNavItems(root);
        const footerData = NavigationModel.getFooterData(root);

        const headerRefs = LayoutView.renderHeader(headerPlaceholder, brand, navItems);
        LayoutView.renderFooter(footerPlaceholder, footerData);

        if (headerRefs && headerRefs.menuButton && headerRefs.nav) {
            headerRefs.menuButton.addEventListener("click", () => {
                LayoutView.toggleMenu(headerRefs.nav, headerRefs.menuButton);
            });
        }
    }
};

document.addEventListener("DOMContentLoaded", () => {
    LayoutController.init();
});
