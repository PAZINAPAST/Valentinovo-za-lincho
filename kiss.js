// Kiss button functionality
document.addEventListener('DOMContentLoaded', function() {
    const kissButton = document.getElementById('kissButton');
    let kissCount = 0;
    
    kissButton.addEventListener('click', function() {
        kissCount++;
        
        // Create a kiss/lip print
        const kiss = document.createElement('div');
        kiss.classList.add('kiss-print');
        kiss.innerHTML = '💋';
        
        // Random position on ENTIRE screen
        const randomX = Math.random() * (window.innerWidth - 60);
        const randomY = Math.random() * (window.innerHeight - 60);
        
        kiss.style.left = `${randomX}px`;
        kiss.style.top = `${randomY}px`;
        
        // Random color variation (pink-red colors)
        const hue = Math.random() * 30 + 330; // Pink-ish colors (330-360)
        kiss.style.color = `hsl(${hue}, 100%, 65%)`;
        
        // Random size
        const randomSize = Math.random() * 30 + 50; // 50-80px
        kiss.style.fontSize = `${randomSize}px`;
        
        // Random rotation for variety
        const randomRotation = Math.random() * 60 - 30; // -30 to +30 degrees
        kiss.style.transform += ` rotate(${randomRotation}deg)`;
        
        // Add to body (not container) - this makes them appear anywhere on screen
        document.body.appendChild(kiss);
        
        // Remove after animation
        setTimeout(() => {
            if (kiss.parentNode) {
                kiss.remove();
            }
        }, 4000);
        
        // Change button text based on kiss count
        const messages = [
            "Še en poljubček! 💋",
            "In še en! 💋💋",
            "Ne morem se ustaviti! 💋💋💋",
            "Tvoj obraz bo poln poljubčkov!",
            "Poljubčki povsod!",
            "Najlepši poljubčki zate!",
            "Neskončno poljubčkov zate!",
            "Moje srce je polno poljubčkov!"
        ];
        
        if (kissCount <= messages.length) {
            kissButton.innerHTML = messages[kissCount - 1];
        }
        
        // Add a little bounce effect
        kissButton.style.transform = 'scale(0.95)';
        setTimeout(() => {
            kissButton.style.transform = '';
        }, 100);
    });
});