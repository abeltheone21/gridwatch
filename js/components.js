async function loadComponent(containerId, filePath) {
    const container = document.getElementById(containerId);
    if (!container) return false;   // this page doesn't use it

    const response = await fetch(filePath);
    if (!response.ok) {
        console.error("File not found: " + filePath);
        return false;
    }

    container.innerHTML = await response.text();
    return true;
}

const sidebarLinkes = {
    resident: [
        { text: "My Reports", url: "my-report.html" },
        { text: "Report Outage", url: "report.html" },
        { text: "Notifications", url: "notifications.html" },
        { text: "Profile", url: "profile.html" }
    ],
    oprator: [
        { text: "Dashbord", url: "dashbord.html" },
        { text: "Incidents", url: "incidents.html" },
        { text: "Map view", url: "map.html" },
        { text: "Reports", url: "reprts.html" },
        { text: "Technicians", url: "technicians.html" },
        { text: "activity log", url: "activity-log.html" }
    ],
    technician: [
        { text: "My assignments", url: "task.html" },
        { text: "Report update", url: "report-update.html" },
        { text: "Notification", url: "notification.html" },
        { text: "Profile", url: "profile.html" }
    ]
};

// works whether the folder is named "oprator" or "operator"
sidebarLinkes.operator = sidebarLinkes.oprator;

function buildSidebar() {
    const parts = location.pathname.split("/");
    const currentPage = parts.pop();
    const role = parts.pop().toLowerCase();

    const list = document.getElementById("sidebar-links");
    const links = sidebarLinkes[role];

    if (!list || !links) {
        console.error("Sidebar not built. Folder found: " + role);
        return;
    }

    let items = "";

    links.forEach(link => {
        const activeClass = link.url === currentPage ? "active" : "";
        items += `<li><a href="${link.url}" class="${activeClass}">${link.text}</a></li>`;
    });

    list.innerHTML = items;
}

function setupNavbar() {
    const hamburger = document.querySelector(".hamburger");
    const menu = document.querySelector(".menu");
    if (!hamburger || !menu) return;

    hamburger.addEventListener("click", () => {
        menu.classList.toggle("open");
        hamburger.classList.toggle("open");
    });
}

loadComponent("navbar-container", "../components/navbar.html")
    .then(loaded => { if (loaded) setupNavbar(); });

loadComponent("sidebar-container", "../components/sidebar.html")
    .then(loaded => { if (loaded) buildSidebar(); });
