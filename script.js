document.addEventListener('DOMContentLoaded', () => {

    let video = document.querySelector('#video-slider');
    let videoBtns = document.querySelectorAll('.vid-btn');
    const searchBtn = document.getElementById('search-btn');
    const loginBtn = document.getElementById('login-btn');
    const menuBtn = document.getElementById('menu-btn');
    const loginForm = document.getElementById('login-form');
   
    videoBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.controls .active').classList.remove('active');
            
            btn.classList.add('active');
            let src = btn.getAttribute('data-src');
             video.src = src; 
            video.play();
        });
    });

    // --- 2. Header Toggle Logic ---
    
    // Toggle Login Form Visibility
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            if (loginForm) {
                loginForm.classList.toggle('hidden');
            }
        });
    }

    // Toggle Search Button (Currently a placeholder since search form is missing)
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            alert('Search functionality placeholder. Add a search form with id="search-form" to enable!');
        });
    }

    // Toggle Mobile Menu Button (Currently a placeholder)
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            alert('Mobile Navigation Menu Toggled!');
            
        });
    }
});