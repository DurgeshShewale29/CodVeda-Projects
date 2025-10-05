document.addEventListener('DOMContentLoaded', () => {
    const btn = document.querySelector('.hero .btn');
    btn.addEventListener('click', () => {
        document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
    });
});
