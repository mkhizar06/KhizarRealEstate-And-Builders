// View: renders project cards and handles lazy-loading of project images.
const ProjectsView = {
    getProjectsContainer() {
        return document.querySelector("section[aria-label='Projects']");
    },

    renderProjects(container, projects, root) {
        if (!container) {
            return;
        }

        projects.forEach((project) => {
            const article = document.createElement("article");
            article.classList.add("project");
            article.dataset.sector = project.sector;

            const h3 = document.createElement("h3");
            h3.textContent = project.title;
            article.appendChild(h3);

            const statusParagraph = document.createElement("p");
            const status = document.createElement("span");
            status.classList.add("badge");
            status.textContent = project.status;
            statusParagraph.appendChild(status);
            article.appendChild(statusParagraph);

            const body = document.createElement("div");
            body.classList.add("body");

            const photoWrapper = document.createElement("div");
            photoWrapper.classList.add("thumbs");
            const span = document.createElement("span");
            const img = document.createElement("img");
            img.dataset.src = root + project.photo;
            img.dataset.alt = project.title;
            img.classList.add("lazy");
            span.appendChild(img);
            photoWrapper.appendChild(span);
            body.appendChild(photoWrapper);

            const description = document.createElement("p");
            description.textContent = project.description;
            body.appendChild(description);

            const specification = document.createElement("p");
            const strong = document.createElement("strong");
            strong.textContent = "Specification: ";
            specification.appendChild(strong);
            specification.appendChild(document.createTextNode(project.specification));
            body.appendChild(specification);

            const blockquote = document.createElement("blockquote");
            blockquote.textContent = project.text;
            body.appendChild(blockquote);

            article.appendChild(body);
            container.appendChild(article);
        });
    },

    lazyLoadImages() {
        const images = document.querySelectorAll("img.lazy");

        for (const img of images) {
            if (img.offsetTop < window.innerHeight + window.pageYOffset) {
                img.src = img.dataset.src;
                img.alt = img.dataset.alt;
                img.classList.remove("lazy");
            }
        }
    }
};
