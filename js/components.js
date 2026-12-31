async function loadComponent(containerId, filePath) {
    const response = await fetch(filePath);
    const html = await response.text();

    document.getElementById(containerId).innerHTML = html;
}

loadComponent("navbar-container", "../components/navbar.html");



