// Lazy loading website sections
const useLazyLoad = () => {
    const sections = document.getElementsByClassName('lazy-section');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    obs.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });
        Array.from(sections).forEach(section => {
            observer.observe(section);
        });
    } else {
        Array.from(sections).forEach(section => {
            section.classList.add('active');
        });
    }
};

const openWhatsAppInNewWindow = () => {
    const phoneNumber = "917974607885";
    const message = "Hello, I want to enquire about Mahadev Battery products.";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
};

const openWhatsAppWithCustomMessage = () => {
    const message = document.getElementById("whatsappInput").value.trim();
    const phoneNumber = "917974607885";
    if(message) {
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, "_blank");
    }
};