// Simple JavaScript for the scare page
function goBackToMain() {
    // Redirect back to the main page
    window.location.href = "index.html";
}

// Optional: Add a little effect when button is clicked
document.querySelector('.back-button')?.addEventListener('click', function() {
    // Add a little bounce effect
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = '';
    }, 100);
});