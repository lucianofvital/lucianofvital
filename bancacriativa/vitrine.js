const projects = [...document.querySelectorAll('.case')]
const controls = document.querySelector('.choices')
const motion = matchMedia('(prefers-reduced-motion: no-preference)')

function select(project) {
  projects.forEach((item, index) => {
    item.hidden = item !== project
    controls.children[index].setAttribute('aria-pressed', String(!item.hidden))
  })
  window.ScrollTrigger?.refresh()
  if (motion.matches && project.animate) {
    project.animate([{opacity: .7, transform: 'translateY(10px)'}, {opacity: 1, transform: 'none'}], 280)
  }
}

for (const project of projects) {
  const button = document.createElement('button')
  button.textContent = project.querySelector('h3').textContent
  button.setAttribute('aria-controls', project.id)
  button.onclick = () => {
    select(project)
    history.replaceState(null, '', '#' + project.id)
  }
  controls.append(button)
}
controls.hidden = false
function fromHash() {
  const project = projects.find(item => '#' + item.id === location.hash)
  if (project) select(project)
}
select(projects[0])
fromHash()
window.addEventListener('hashchange', fromHash)

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger)
  gsap.matchMedia().add('(min-width: 800px) and (prefers-reduced-motion: no-preference)', () => {
    gsap.from('.ticket', {y: 32, rotation: 4, duration: .6})
    gsap.to('.back', {yPercent: 8, scrollTrigger: {
      trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true
    }})
    gsap.utils.toArray('.art > div').forEach(piece => {
      gsap.from(piece, {yPercent: 14, rotation: 0, duration: .45,
        scrollTrigger: {trigger: piece.parentElement, start: 'top 92%', once: true}})
    })
  })
}

const menu = document.querySelector('.mobile-menu')
const header = menu.closest('header')
menu.hidden = false
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'))
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false)
})
header.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    menu.focus()
  }
})

const hero = document.querySelector('.hero')
const pause = hero.querySelector('.motion-toggle')
function updateMotion() {
  pause.hidden = !motion.matches
  hero.classList.toggle('animated', motion.matches)
}
pause.addEventListener('click', () => {
  const paused = hero.classList.toggle('still')
  pause.setAttribute('aria-label', (paused ? 'Retomar' : 'Pausar') + ' animação de fundo')
})
motion.addEventListener('change', updateMotion)
updateMotion()
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    hero.classList.toggle('outside', !entry.isIntersecting)
  }).observe(hero)
}
