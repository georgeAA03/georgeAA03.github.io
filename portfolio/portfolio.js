document.documentElement.classList.add("js");

document.querySelectorAll("nav").forEach(nav => {
    nav.setAttribute("aria-label", "Project navigation");
});

const footer = document.querySelector("footer");
if (footer && !footer.querySelector(".site-footer-links")) {
    const footerLinks = document.createElement("div");
    footerLinks.className = "site-footer-links";
    footerLinks.innerHTML = `
        <a href="mailto:gja07@mail.aub.edu">Email</a>
        <a href="https://www.linkedin.com/in/george-abou-assaleh-2087a4261/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://github.com/georgeAA03" target="_blank" rel="noopener noreferrer">GitHub</a>
    `;
    footer.appendChild(footerLinks);
}

const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("nav a").forEach(link => {
    const linkPage = link.getAttribute("href").split("/").pop();
    if (linkPage === currentPage) {
        link.setAttribute("aria-current", "page");
    }
});

const projectDetails = {
    "ethical1.html": {
        role: "Penetration Tester",
        status: "Completed",
        deliverable: "Technical walkthrough"
    },
    "ethical2.html": {
        role: "Penetration Tester",
        status: "Completed",
        deliverable: "Technical walkthrough"
    },
    "dfir.html": {
        role: "DFIR Analyst",
        status: "Completed",
        deliverable: "Investigation case study"
    },
    "fyp.html": {
        role: "Security Engineer",
        status: "Completed",
        deliverable: "Project case study"
    },
    "loki.html": {
        role: "Security Researcher",
        status: "Completed",
        deliverable: "Technical report"
    }
};

const nextProjects = {
    "ethical1.html": ["ethical2.html", "Ethical Hacking II"],
    "ethical2.html": ["dfir.html", "Multi-Host DFIR"],
    "dfir.html": ["fyp.html", "AI-Enhanced ELK Monitoring"],
    "fyp.html": ["loki.html", "LOKI Research"],
    "loki.html": ["ethical1.html", "Ethical Hacking I"]
};

const details = projectDetails[currentPage];
if (details) {
    const meta = document.createElement("div");
    meta.className = "project-meta";
    meta.innerHTML = `
        <div><span>My role</span><strong>${details.role}</strong></div>
        <div><span>Project status</span><strong>${details.status}</strong></div>
        <div><span>Deliverable</span><strong>${details.deliverable}</strong></div>
    `;
    const header = document.querySelector("header");
    header.insertAdjacentElement("afterend", meta);

    const next = nextProjects[currentPage];
    const pagination = document.createElement("div");
    pagination.className = "project-pagination";
    pagination.innerHTML = `
        <a href="${next[0]}">
            <span>Next project</span>
            <strong>${next[1]} <i class="fas fa-arrow-right"></i></strong>
        </a>
    `;
    document.querySelector("main").insertAdjacentElement("afterend", pagination);
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
        const target = document.querySelector(link.getAttribute("href"));
        if (!target) return;

        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        if (!target.hasAttribute("tabindex")) {
            target.setAttribute("tabindex", "-1");
        }
        target.focus({ preventScroll: true });
    });
});

const sections = document.querySelectorAll("section");
sections.forEach((section, index) => {
    section.style.setProperty("--reveal-delay", `${(index % 4) * 90}ms`);
});

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    sections.forEach(section => observer.observe(section));
} else {
    sections.forEach(section => section.classList.add("show"));
}
