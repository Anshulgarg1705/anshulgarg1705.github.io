document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navigation Toggle for Mobile Layouts
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // 2. Project Screenshot Modal Popup Logic
    const modal = document.getElementById('projectModal');
    const modalGallery = document.getElementById('modalGallery');
    const closeModal = document.querySelector('.close-modal');

    document.querySelectorAll('.view-project-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Read image array from data-images attribute inside the HTML button
            const imgData = JSON.parse(btn.getAttribute('data-images'));
            modalGallery.innerHTML = ''; // Reset any previous data
            
            imgData.forEach(src => {
                const imgElement = document.createElement('img');
                imgElement.src = src;
                imgElement.alt = "Project Screenshot";
                modalGallery.appendChild(imgElement);
            });
            
            modal.style.display = 'flex';
        });
    });

    // Close Modal via 'X' click or Background click
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // 3. Dynamic Scroll Active Highlighting for Nav Menu
    const sections = document.querySelectorAll('section, header');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= (sectionTop - 160)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === current) {
                item.classList.add('active');
            }
        });
    });
});