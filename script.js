const year = document.getElementById('year')
year.textContent = new Date().getFullYear()
const themeToggle = document.getElementById('themeToggle')
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark')
    themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙'
})
const menuToggle = document.getElementById('menu-toggle')
const navLinks = document.getElementById('nav-links')
menuToggle.addEventListener('click', () => { navLinks.classList.toggle('active') })
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const t = document.querySelector(a.getAttribute('href'))
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); navLinks.classList.remove('active') }
    })
})
const form = document.getElementById('contactForm')
const sendBtn = document.getElementById('sendBtn')
const status = document.getElementById('status')
form.addEventListener('submit', e => {
    e.preventDefault()
    sendBtn.disabled = true
    status.textContent = 'Envoi...'
    setTimeout(() => {
        sendBtn.disabled = false
        status.textContent = 'Message envoyé avec succès !'
        form.reset()
    }, 1000)
})
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible')
    })
})
document.querySelectorAll('.card, section h2, .hero').forEach(el => {
    el.classList.add('fade-in')
    observer.observe(el)
})
