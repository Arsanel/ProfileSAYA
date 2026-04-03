document.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('.glass-card');
    
    // 3D tilt effect on mouse move
    document.addEventListener('mousemove', (e) => {
        // Only run if the card has finished animating in
        if (card.style.opacity === '1' || window.getComputedStyle(card).opacity === '1') {
            let xAxis = (window.innerWidth / 2 - e.pageX) / 30;
            let yAxis = (window.innerHeight / 2 - e.pageY) / 30;
            
            card.style.transform = `translateY(0) rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        }
    });

    // Reset rotation on mouse leave
    document.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) rotateY(0deg) rotateX(0deg)';
        card.style.transition = 'transform 0.5s ease';
    });
    
    // Remove transition after it's applied for smoother effect during mouse movement
    document.addEventListener('mouseenter', () => {
        card.style.transition = 'none';
        
        // Add a slight hover lift
        setTimeout(() => {
            if (card.style.transition === 'none') {
                card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.4)';
            }
        }, 100);
    });
});
