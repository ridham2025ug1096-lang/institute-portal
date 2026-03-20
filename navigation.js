function loadSidebar() {
    const sidebarHTML = `
        <div class="sidebar">
            <div style="padding: 30px; text-align: center;">
                <div style="background: white; color: #1a237e; padding: 15px; border-radius: 12px; font-weight: 800; font-size: 1.5rem; display: inline-block; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">
                    ICC
                </div>
                <h2 style="font-size: 0.9rem; margin-top: 15px; letter-spacing: 2px;">ICC INSTITUTE</h2>
            </div>
            
            <a href="index.html">Campus Home</a>
            <a href="about.html">About Institute</a>
            <a href="courses.html">Departments</a>
            <a href="downloads.html">Notice & Media</a>
            <a href="registration.html">Admissions 2026</a>
            <a href="results.html">Result Portal</a>
            <a href="contact.html">Contact Us</a>
            <a href="about.html">About Institute</a>
            
            <div style="position: absolute; bottom: 20px; width: 100%; text-align: center; font-size: 0.7rem; color: #bdc3c7;">
                v2.0 Beta | Admin Access
            </div>
        </div>
    `;
    document.getElementById('sidebar-container').innerHTML = sidebarHTML;

    // Auto-Active Link Highlighter
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const links = document.querySelectorAll('.sidebar a');
    links.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

window.onload = loadSidebar;