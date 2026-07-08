document.querySelectorAll('.contact-form').forEach(form => {
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        alert('Thank you! Your request has been sent.');
        this.reset();
    });
});
document.querySelectorAll('.image-card').forEach(card => {
    card.addEventListener('click', function() {
        // Toggle an active scale look when a user clicks a gallery card
        this.style.transform = this.style.transform === 'scale(1.05)' ? 'translateY(-8px)' : 'scale(1.05)';
    });
});