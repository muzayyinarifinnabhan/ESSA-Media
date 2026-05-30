document.addEventListener('DOMContentLoaded', function() {
    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const themeIcon = themeToggle.querySelector('i');
    
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        
        if (body.classList.contains('dark-theme')) {
            body.setAttribute('data-theme', 'dark');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            body.removeAttribute('data-theme');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    });
    
    // Hamburger Menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Navigation
    const navLinks = document.querySelectorAll('.nav-link');
    const contentSections = document.querySelectorAll('.content-section');
    const videoPlayerContainer = document.getElementById('video-player-container');
    
    function showSection(sectionId) {
        // Hide all sections
        contentSections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Hide video player if it's visible
        if (videoPlayerContainer.style.display === 'block') {
            videoPlayerContainer.style.display = 'none';
        }
        
        // Show selected section
        const selectedSection = document.getElementById(sectionId);
        if (selectedSection) {
            selectedSection.classList.add('active');
        }
        
        // Close mobile menu
        if (window.innerWidth <= 768) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }
    
    // Home link
    document.getElementById('home-link').addEventListener('click', (e) => {
        e.preventDefault();
        showSection('home-section');
        
        // Remove active class from all links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to home link
        document.getElementById('home-link').classList.add('active');
    });
    
    // Profile dropdown toggle - Fixed for both desktop and mobile
    const profileDropdown = document.getElementById('profile-dropdown');
    const profileLink = document.getElementById('profile-link');
    
    // For both desktop and mobile - click functionality
    profileLink.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation(); // Prevent event from bubbling up
        
        // Toggle current dropdown
        if (window.innerWidth <= 768) {
            // Mobile: toggle class 'active' on dropdown-content
            const dropdownContent = profileDropdown.querySelector('.dropdown-content');
            dropdownContent.classList.toggle('active');
        } else {
            // Desktop: toggle class 'active' on parent dropdown
            profileDropdown.classList.toggle('active');
        }
    });
    
    // About link - PERBAIKAN
    document.getElementById('about-link').addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation(); // Prevent event from bubbling up
        
        // Close dropdown
        if (window.innerWidth <= 768) {
            // Mobile: remove active class from dropdown-content
            const dropdownContent = profileDropdown.querySelector('.dropdown-content');
            dropdownContent.classList.remove('active');
        } else {
            // Desktop: remove active class from parent dropdown
            profileDropdown.classList.remove('active');
        }
        
        // Show about section
        showSection('about-section');
        
        // Remove active class from all links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to profile link (parent of about link)
        document.getElementById('profile-link').classList.add('active');
    });
    
    // Gallery link
    document.getElementById('gallery-link').addEventListener('click', (e) => {
        e.preventDefault();
        showSection('gallery-section');
        
        // Remove active class from all links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to gallery link
        document.getElementById('gallery-link').classList.add('active');
    });
    
    // Info link - Mengganti Contact link
    document.getElementById('info-link').addEventListener('click', (e) => {
        e.preventDefault();
        showSection('info-section');
        
        // Remove active class from all links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to info link
        document.getElementById('info-link').classList.add('active');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!profileDropdown.contains(e.target)) {
            if (window.innerWidth <= 768) {
                // Mobile: remove active class from dropdown-content
                const dropdownContent = profileDropdown.querySelector('.dropdown-content');
                dropdownContent.classList.remove('active');
            } else {
                // Desktop: remove active class from parent dropdown
                profileDropdown.classList.remove('active');
            }
        }
    });
    
    // Footer links - PERBAIKAN: Tambahkan scroll to top
    document.getElementById('footer-home-link').addEventListener('click', (e) => {
        e.preventDefault();
        showSection('home-section');
        
        // Remove active class from all links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to home link
        document.getElementById('home-link').classList.add('active');
        
        // Scroll to top of the page
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    document.getElementById('footer-about-link').addEventListener('click', (e) => {
        e.preventDefault();
        showSection('about-section');
        
        // Remove active class from all links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to profile link
        document.getElementById('profile-link').classList.add('active');
        
        // Scroll to top of the page
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    document.getElementById('footer-gallery-link').addEventListener('click', (e) => {
        e.preventDefault();
        showSection('gallery-section');
        
        // Remove active class from all links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to gallery link
        document.getElementById('gallery-link').classList.add('active');
        
        // Scroll to top of the page
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    document.getElementById('footer-info-link').addEventListener('click', (e) => {
        e.preventDefault();
        showSection('info-section');
        
        // Remove active class from all links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to info link
        document.getElementById('info-link').classList.add('active');
        
        // Scroll to top of the page
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Division links in footer
    const divisionLinks = document.querySelectorAll('.division-link');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const videoCards = document.querySelectorAll('.video-card');
    
    divisionLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Get the division from data attribute
            const division = link.getAttribute('data-division');
            
            // Navigate to home section
            showSection('home-section');
            
            // Remove active class from all nav links
            navLinks.forEach(navLink => {
                navLink.classList.remove('active');
            });
            
            // Add active class to home link
            document.getElementById('home-link').classList.add('active');
            
            // Apply the filter
            filterBtns.forEach(btn => {
                btn.classList.remove('active');
                if (btn.getAttribute('data-filter') === division) {
                    btn.classList.add('active');
                }
            });
            
            // Filter videos
            videoCards.forEach(card => {
                if (card.getAttribute('data-division') === division) {
                    card.style.display = 'block';
                    card.classList.add('animate-fadeIn');
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Scroll to top of the page
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });
    
    // Slider
    const slider = document.getElementById('slider');
    const slides = slider.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    
    function showSlide(index) {
        if (index < 0) {
            currentSlide = slides.length - 1;
        } else if (index >= slides.length) {
            currentSlide = 0;
        } else {
            currentSlide = index;
        }
        
        slider.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Update dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        dots[currentSlide].classList.add('active');
    }
    
    function nextSlide() {
        showSlide(currentSlide + 1);
    }
    
    // Auto slide
    setInterval(nextSlide, 5000);
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });
    
    // Video Filter
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            
            videoCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-division') === filter) {
                    card.style.display = 'block';
                    card.classList.add('animate-fadeIn');
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
    
    // Video Player
    const videoCardsClickable = document.querySelectorAll('.video-card');
    const backBtn = document.getElementById('back-btn');
    
    // Video elements
    const videoPlayer = document.getElementById('video-player');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const progressBar = document.getElementById('progress-bar');
    const progressContainer = document.getElementById('progress-container');
    const volumeBtn = document.getElementById('volume-btn');
    const volumeSlider = document.getElementById('volume-slider');
    const fullscreenBtn = document.getElementById('fullscreen-btn');
    
    // Video details elements
    const videoPlayerTitle = document.getElementById('video-player-title');
    const videoDetailsTitle = document.getElementById('video-details-title');
    const videoDetailsCreator = document.getElementById('video-details-creator');
    const videoDetailsDate = document.getElementById('video-details-date');
    const videoDetailsDivision = document.getElementById('video-details-division');
    const videoDetailsDescription = document.getElementById('video-details-description');
    
    // Open video player
    videoCardsClickable.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('.video-title').textContent;
            const creator = card.querySelector('.video-meta span:first-child').textContent;
            const date = card.querySelector('.video-meta span:last-child').textContent;
            const division = card.querySelector('.video-division').textContent;
            const description = card.querySelector('.video-description').textContent;
            const videoSrc = card.getAttribute('data-video');
            
            // Set video details
            videoPlayerTitle.textContent = title;
            videoDetailsTitle.textContent = title;
            videoDetailsCreator.textContent = creator;
            videoDetailsDate.textContent = date;
            videoDetailsDivision.textContent = division;
            videoDetailsDescription.textContent = description;
            
            // Set video source
            videoPlayer.querySelector('source').src = videoSrc;
            videoPlayer.load();
            
            // Hide all sections
            contentSections.forEach(section => {
                section.classList.remove('active');
            });
            
            // Show video player
            videoPlayerContainer.style.display = 'block';
            videoPlayerContainer.classList.add('animate-slideIn');
            
            // Reset video player
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
            progressBar.style.width = '0%';
        });
    });
    
    // Back to home
    backBtn.addEventListener('click', () => {
        videoPlayerContainer.style.display = 'none';
        showSection('home-section');
        
        // Remove active class from all links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to home link
        document.getElementById('home-link').classList.add('active');
        
        videoPlayer.pause();
    });
    
    // Play/Pause functionality
    playPauseBtn.addEventListener('click', () => {
        if (videoPlayer.paused) {
            videoPlayer.play();
            playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        } else {
            videoPlayer.pause();
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
    });
    
    // Update progress bar
    videoPlayer.addEventListener('timeupdate', () => {
        const progress = (videoPlayer.currentTime / videoPlayer.duration) * 100;
        progressBar.style.width = `${progress}%`;
    });
    
    // Seek functionality
    progressContainer.addEventListener('click', (e) => {
        const width = progressContainer.clientWidth;
        const clickX = e.offsetX;
        const duration = videoPlayer.duration;
        
        videoPlayer.currentTime = (clickX / width) * duration;
    });
    
    // Volume control
    volumeSlider.addEventListener('input', () => {
        videoPlayer.volume = volumeSlider.value;
        
        if (videoPlayer.volume === 0) {
            volumeBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
        } else if (videoPlayer.volume < 0.5) {
            volumeBtn.innerHTML = '<i class="fas fa-volume-down"></i>';
        } else {
            volumeBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
        }
    });
    
    volumeBtn.addEventListener('click', () => {
        if (videoPlayer.volume === 0) {
            videoPlayer.volume = 1;
            volumeSlider.value = 1;
            volumeBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
        } else {
            videoPlayer.volume = 0;
            volumeSlider.value = 0;
            volumeBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
        }
    });
    
    // Fullscreen functionality
    fullscreenBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            if (videoPlayerContainer.requestFullscreen) {
                videoPlayerContainer.requestFullscreen();
            } else if (videoPlayerContainer.webkitRequestFullscreen) { /* Safari */
                videoPlayerContainer.webkitRequestFullscreen();
            } else if (videoPlayerContainer.msRequestFullscreen) { /* IE11 */
                videoPlayerContainer.msRequestFullscreen();
            }
            fullscreenBtn.innerHTML = '<i class="fas fa-compress"></i>';
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.webkitExitFullscreen) { /* Safari */
                document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) { /* IE11 */
                document.msExitFullscreen();
            }
            fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
        }
    });
    
    // Search functionality - Fixed to work from any navigation
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    
    function searchVideos() {
        const searchTerm = searchInput.value.toLowerCase();
        
        // If not on home section, switch to home section
        if (!document.getElementById('home-section').classList.contains('active')) {
            showSection('home-section');
            
            // Remove active class from all links
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            
            // Add active class to home link
            document.getElementById('home-link').classList.add('active');
        }
        
        // Reset filter to show all videos
        filterBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-filter') === 'all') {
                btn.classList.add('active');
            }
        });
        
        videoCards.forEach(card => {
            const title = card.querySelector('.video-title').textContent.toLowerCase();
            const creator = card.querySelector('.video-meta span:first-child').textContent.toLowerCase();
            const division = card.querySelector('.video-division').textContent.toLowerCase();
            const description = card.querySelector('.video-description').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || creator.includes(searchTerm) || division.includes(searchTerm) || description.includes(searchTerm)) {
                card.style.display = 'block';
                card.classList.add('animate-fadeIn');
            } else {
                card.style.display = 'none';
            }
        });
    }
    
    searchBtn.addEventListener('click', searchVideos);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            searchVideos();
        }
    });
    
    // Tombol Selengkapnya untuk Video
    document.getElementById('more-videos-btn').addEventListener('click', (e) => {
        e.preventDefault();
        alert('Fitur selengkapnya video akan segera hadir!');
    });
    
    // Tombol Selengkapnya untuk Gallery
    document.getElementById('more-gallery-btn').addEventListener('click', (e) => {
        e.preventDefault();
        alert('Fitur selengkapnya galeri akan segera hadir!');
    });
    
    // Add animation on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-slideIn');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.video-card, .gallery-item').forEach(card => {
        observer.observe(card);
    });
});