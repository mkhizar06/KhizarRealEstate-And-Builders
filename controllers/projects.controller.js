// Controller: coordinates ProjectsModel and ProjectsView and manages lazy-loading events.
const ProjectsController = {
    init() {
        const root = document.body.dataset.root || "../../";
        const container = ProjectsView.getProjectsContainer();
        const projects = ProjectsModel.getAllProjects();

        ProjectsView.renderProjects(container, projects, root);

        const handleLazyLoad = () => ProjectsView.lazyLoadImages();
        document.addEventListener("scroll", handleLazyLoad);
        window.addEventListener("resize", handleLazyLoad);
        window.addEventListener("orientationchange", handleLazyLoad);

        handleLazyLoad();
    }
};

document.addEventListener("DOMContentLoaded", () => {
    ProjectsController.init();
});
