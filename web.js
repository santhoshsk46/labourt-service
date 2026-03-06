function openLogin() {
window.location.href = "home.html";
}

function sendMessage() {
    alert("Message sent successfully!");
}

// Smooth scrolling
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector(link.getAttribute('href'))
            .scrollIntoView({ behavior: 'smooth' });
    });
});
