// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(function (question) {
    question.addEventListener('click', function () {
        var item = question.parentElement;
        var isActive = item.classList.contains('active');

        // Close all open items
        document.querySelectorAll('.faq-item').forEach(function (i) {
            i.classList.remove('active');
        });

        // Open clicked item if it wasn't already open
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Smooth scroll for cover arrow
var coverArrow = document.querySelector('.cover-arrow');
if (coverArrow) {
    coverArrow.addEventListener('click', function () {
        var welcomeSection = document.getElementById('welcome');
        if (welcomeSection) {
            welcomeSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}
