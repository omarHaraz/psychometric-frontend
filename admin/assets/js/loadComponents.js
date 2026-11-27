function loadComponent(id, file, callback) {
    fetch(file)
        .then(response => response.text())
        .then(data => {
            document.getElementById(id).innerHTML = data;

            if (callback) {
                callback();
            }
        })
        .catch(error => {
            console.error(`Failed to load ${file}:`, error);
        });
}

function setActiveSidebarItem() {
    const currentPage = window.location.pathname.split("/").pop();
    const urlParams = new URLSearchParams(window.location.search);
    const examParam = urlParams.get("exam") ? urlParams.get("exam").toUpperCase() : "";
    const groupIdParam = urlParams.get("groupId");

    // If on nafis-candidates.html, ensure the nafisSubmenu is expanded
    if (currentPage === "nafis-candidates.html") {
        const nafisSubmenu = document.getElementById("nafisSubmenu");
        const nafisMenuLink = document.getElementById("sidebar-nafis-menu");
        if (nafisSubmenu) {
            nafisSubmenu.classList.add("show");
        }
        if (nafisMenuLink) {
            nafisMenuLink.setAttribute("aria-expanded", "true");
        }
    }

    document.querySelectorAll("#sidebar .nav-link").forEach(link => {
        const href = link.getAttribute("href");
        if (!href) return;

        let isMatch = false;
        if (currentPage === "item-bank.html") {
            if (examParam === "EMPLOYMENT" && link.id === "sidebar-bank-employment") {
                isMatch = true;
            } else if ((examParam === "PSYCHOMETRIC" || !examParam) && link.id === "sidebar-bank-psychometric") {
                isMatch = true;
            }
        } else if (currentPage === "nafis-candidates.html") {
            if (link.id === "sidebar-nafis-menu") {
                // Don't mark the accordion header as active pill, keep submenu items highlighted
                isMatch = false;
            } else if (groupIdParam && link.id === `nafis-group-${groupIdParam}`) {
                isMatch = true;
            } else if (!groupIdParam) {
                const firstGroupLink = document.querySelector("#sidebar-nafis-groups .nav-item:first-child a");
                if (firstGroupLink && link === firstGroupLink) {
                    isMatch = true;
                }
            }
        } else if (href.includes(currentPage)) {
            isMatch = true;
        }

        if (isMatch) {
            link.classList.add("active", "bg-gradient-dark", "text-white");
            link.classList.remove("text-dark", "text-secondary");
        } else {
            link.classList.remove("active", "bg-gradient-dark", "text-white");
            if (link.closest("#nafisSubmenu")) {
                link.classList.add("text-secondary");
            } else {
                link.classList.add("text-dark");
            }
        }
    });
}

async function initNafisSidebar() {
    const isLocal = typeof window !== 'undefined' && (
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1' ||
        window.location.protocol === 'file:'
    );
    const API_BASE_URL = isLocal ? 'http://localhost:8081' : 'https://api.psychometricarab.com';

    const userStr = localStorage.getItem("user");
    if (!userStr) return;

    let token = null;
    try {
        const userObj = JSON.parse(userStr);
        token = userObj.token;
    } catch (e) {
        return;
    }

    if (!token) return;

    try {
        const res = await fetch(`${API_BASE_URL}/api/admin/nafis/groups`, {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        if (res.ok) {
            const groups = await res.json();
            const groupsContainer = document.getElementById("sidebar-nafis-groups");
            if (groupsContainer) {
                groupsContainer.innerHTML = '';

                groups.forEach(g => {
                    const li = document.createElement("li");
                    li.className = "nav-item";
                    li.innerHTML = `
                        <a class="nav-link text-secondary py-1 px-2 text-xs d-flex align-items-center justify-content-between" 
                           href="../pages/nafis-candidates.html?groupId=${g.id}" 
                           id="nafis-group-${g.id}" 
                           title="${g.name}">
                            <span class="text-truncate" style="max-width: 110px;">${g.name}</span>
                            <span class="badge badge-xs bg-light text-dark ms-1">${g.candidateCount || 0}</span>
                        </a>
                    `;
                    groupsContainer.appendChild(li);
                });

                setActiveSidebarItem();
            }
        }
    } catch (e) {
        console.warn("Failed to load Nafis groups for sidebar:", e);
    }

    const addGroupBtn = document.getElementById("sidebarAddGroupBtn");
    if (addGroupBtn) {
        addGroupBtn.addEventListener("click", () => {
            if (typeof window.openGroupModal === "function") {
                window.openGroupModal();
            } else {
                window.location.href = "../pages/nafis-candidates.html?action=new-group";
            }
        });
    }
}

function initNavbarUser() {
    const userStr = localStorage.getItem("user");
    if (userStr) {
        try {
            const user = JSON.parse(userStr);
            const nameEl = document.getElementById("nav-user-name");
            const emailEl = document.getElementById("nav-user-email");
            if (nameEl && user.name) nameEl.textContent = user.name;
            if (emailEl && user.email) emailEl.textContent = user.email;
        } catch (e) {
            console.error("Failed to parse user session:", e);
        }
    }

    const logoutBtn = document.getElementById("nav-logout-btn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            localStorage.removeItem("user");
            window.location.href = "../../auth/login.html";
        });
    }
}

// Load Sidebar
loadComponent("sidebar", "../components/sidebar.html", () => {
    setActiveSidebarItem();
    initNafisSidebar();
});

// Load Navbar
loadComponent("navbar", "../components/navbar.html", initNavbarUser);