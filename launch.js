document.addEventListener("DOMContentLoaded", () => {
    
    // --- CUSTOMIZE YOUR LAUNCH DATE HERE ---
    // The format is: YYYY-MM-DDTHH:MM:SS
    const launchDate = new Date("2025-09-28T10:00:00").getTime();
    
    // --- Element Selections ---
    const countdownContainer = document.getElementById("countdown-container");
    const launchedMessage = document.getElementById("launched-message");
    const launchButton = document.getElementById('explore-btn');
    const animationOverlay = document.getElementById('animation-overlay');
    const launchVideo = document.getElementById('launch-video');

    // --- Countdown Timer Logic ---
    const interval = setInterval(() => {
        const now = new Date().getTime();
        const distance = launchDate - now;

        // Time calculations
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const formatTime = (time) => (time < 10 ? `0${time}` : time);

        // Display results
        document.getElementById("days").innerText = formatTime(days);
        document.getElementById("hours").innerText = formatTime(hours);
        document.getElementById("minutes").innerText = formatTime(minutes);
        document.getElementById("seconds").innerText = formatTime(seconds);

        // When countdown finishes
        if (distance < 0) {
            clearInterval(interval);
            countdownContainer.classList.add("hidden");
            launchedMessage.classList.remove("hidden");
        }
    }, 1000);


    // --- JAVASCRIPT FOR VIDEO-BASED LAUNCH ---
    
    // 1. Listen for a click on the launch button
    launchButton.addEventListener('click', function(event) {
        // Prevent the link from navigating immediately
        event.preventDefault();

        // Make the animation overlay visible
        animationOverlay.classList.add('visible');
        
        // Play the video
        launchVideo.play();
    });

    // 2. Listen for when the video has finished playing
    launchVideo.addEventListener('ended', function() {
        // Once the video ends, redirect to the main website
        window.location.href = launchButton.href;
    });
});