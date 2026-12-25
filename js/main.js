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

// Project tabs: click, or use the arrow keys
const tabs = [...document.querySelectorAll('[role=tab]')]
const showTab = (tab) => {
  tabs.forEach((t) => {
    const selected = t === tab
    t.setAttribute('aria-selected', String(selected))
    t.tabIndex = selected ? 0 : -1
    document.getElementById(t.getAttribute('aria-controls')).hidden = !selected
  })
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => showTab(tab))
  tab.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    const next = tabs[(i + step + tabs.length) % tabs.length]
    showTab(next)
    next.focus()
  })
})

// The light on each service card follows the pointer
document.querySelectorAll('.tile').forEach((tile) => {
  tile.addEventListener('pointermove', (e) => {
    const box = tile.getBoundingClientRect()
    tile.style.setProperty('--x', `${e.clientX - box.left}px`)
    tile.style.setProperty('--y', `${e.clientY - box.top}px`)
  })
})
