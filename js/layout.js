document.addEventListener('DOMContentLoaded', function () {

    // Header (Navbar)
    const headerHTML = `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-4 shadow-sm">
        <div class="container align-items-center">
            <a class="navbar-brand fw-bold text-warning" href="../index.html">
                <i class="bi bi-book-half me-1"></i> Student Portal
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto align-items-center">
                    <li class="nav-item">
                        <a class="nav-link" id="nav-home" href="../index.html">
                            <i class="bi bi-house-door-fill me-1"></i> Home
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" id="nav-add" href="../pages/add-students.html">
                            <i class="bi bi-person-plus-fill me-1"></i> Add Student
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" id="nav-view" href="../pages/view-students.html">
                            <i class="bi bi-people-fill me-1"></i> View Students
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
    `;

    // Footer
    const footerHTML = `
    <footer class="bg-dark text-light text-center py-3 mt-auto shadow-lg">
        <div class="container">
            <p class="mb-0 small">
                &copy; 2026 Student Portal. Developed by <strong>Arif Iquebal</strong>. All Rights Reserved.
            </p>
        </div>
    </footer>
    `;

    // Insert Header and Footer into the respective placeholders
    const headerPlaceholder = document.getElementById('header');
    const footerPlaceholder = document.getElementById('footer');

    if (headerPlaceholder) {
        headerPlaceholder.innerHTML = headerHTML;
    }

    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = footerHTML;
    }

    // Dynamic Active Link Highlighting
    const currentPath = window.location.pathname;

    if (currentPath.includes('pages/add-students.html')) {
        document.getElementById('nav-add').classList.add('active');
    } else if (currentPath.includes('pages/view-students.html')) {
        document.getElementById('nav-view').classList.add('active');
    } else {
        document.getElementById('nav-home').classList.add('active');
    }
});