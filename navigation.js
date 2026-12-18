const toggle = document.querySelector('.menu-toggle')
const navigation = document.getElementById('primary-links')
const compact = window.matchMedia('(max-width: 1050px)')

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open))
  toggle.textContent = open ? 'Close' : 'Menu'
}

toggle.hidden = false
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'))
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    toggle.focus()
  }
})
compact.addEventListener('change', () => setMenu(false))

// Keep bookmarks to the book visible even in browsers that leave details closed.
function revealBook() {
  const target = document.querySelector(':target')
  const biography = target?.closest('details.biography')
  if (biography && !biography.open) {
    biography.open = true
    target.scrollIntoView()
  }
}
window.addEventListener('hashchange', revealBook)
revealBook()
