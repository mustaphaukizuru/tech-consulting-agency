// Menu on small screens
const menu = document.querySelector('.menu')
const nav = document.getElementById('nav')
const setMenu = (open) => {
  menu.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'))
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})

// Pesos or dollars
document.querySelectorAll('[data-currency]').forEach((button) => {
  button.addEventListener('click', () => {
    const { currency } = button.dataset
    document.querySelectorAll('[data-currency]').forEach((b) => b.setAttribute('aria-pressed', String(b === button)))
    document.querySelectorAll('[data-price]').forEach((el) => { el.textContent = el.dataset[currency] })
  })
})

// The site has no server, so the form hands a ready email to the visitor's mail app.
const form = document.getElementById('contactForm')
form?.addEventListener('submit', (e) => {
  e.preventDefault()
  const data = Object.fromEntries(new FormData(form))
  const subject = `${data.service}: ${data.name}`
  const details = [`Name: ${data.name}`, `Email: ${data.email}`]
  if (data.company) details.push(`Company: ${data.company}`)
  const body = `${data.message}\n\n${details.join('\n')}`
  window.location.href = `mailto:hello@mustaphaukizuru.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  document.getElementById('formNote').textContent = 'Your email is ready. Press send in your mail app. If nothing opened, write to hello@mustaphaukizuru.com.'
})
