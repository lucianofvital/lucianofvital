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

// O catálogo fica recolhido na entrada; links diretos revelam a categoria certa.
const departments = [...document.querySelectorAll('.dept')]
const categories = document.querySelector('.departamentos')
const catalog = document.querySelector('#catalogo-detalhes')
const catalogSection = document.querySelector('#servicos')
function showDepartment(hash, scroll = false) {
  const target = document.getElementById(hash.slice(1))
  if (target && catalogSection.contains(target)) catalog.open = true
  const active = target?.closest('.dept')
  if (!active && !scroll) return
  const current = active || departments[0]
  for (const section of departments) {
    section.hidden = current !== section
    const link = categories.querySelector('[href="#' + section.id + '"]')
    if (section.hidden) link.removeAttribute('aria-current')
    else link.setAttribute('aria-current', 'true')
  }
  window.ScrollTrigger?.refresh()
  if (active) {
    current.focus({preventScroll: true})
    const anchor = target === current ? categories : target
    anchor.scrollIntoView()
  }
}
showDepartment(location.hash, true)
window.addEventListener('hashchange', () => showDepartment(location.hash))
catalog.addEventListener('toggle', () => window.ScrollTrigger?.refresh())
// Mesmo hash: reabrir quando a pessoa fechou o catálogo.
for (const link of document.querySelectorAll('a[href="#servicos"]')) {
  link.addEventListener('click', () => { catalog.open = true })
}

const products = [...document.querySelectorAll('.produto input')]
const review = document.querySelector('.revisar')
const list = document.querySelector('#lista')
const send = list.querySelector('a')
const dock = document.querySelector('.dock')
const general = [...document.querySelectorAll('.quote,.hero .bc-button,.bc-close .bc-button,.dock a')]
const initial = general.map(link => link.href)
const whatsapp = new URL(initial[0])
const selected = () => products.filter(item => item.checked)
function updateList() {
  const items = selected()
  review.hidden = !items.length
  review.querySelector('span').textContent = items.length
  dock.hidden = !!items.length
  whatsapp.searchParams.set('text', 'Oi, Luciano! Vim pelo site da Banca Criativa e queria um orçamento para:\n' +
    items.map(item => '• ' + item.value).join('\n'))
  general.forEach((link, i) => { link.href = items.length ? whatsapp.href : initial[i] })
  send.hidden = !items.length
  if (items.length) send.href = whatsapp.href
  else send.removeAttribute('href')
  list.querySelector('[role=status]').textContent = items.length
    ? (items.length === 1 ? '1 item selecionado' : items.length + ' itens selecionados')
    : 'Escolhe pelo menos um item para pedir o orçamento.'
}
function openList(options = []) {
  const rows = list.querySelector('.itens')
  rows.replaceChildren()
  for (const item of new Set([...selected(), ...options])) {
    const label = document.createElement('label')
    const copy = item.cloneNode()
    copy.checked = item.checked
    copy.onchange = () => {
      item.checked = copy.checked
      updateList()
    }
    label.append(copy, item.value)
    rows.append(label)
  }
  updateList()
  list.showModal()
}
document.querySelector('.multi').hidden = false
for (const product of products) {
  product.parentElement.hidden = false
  product.onchange = updateList
}
for (const button of document.querySelectorAll('[data-itens]')) {
  button.hidden = false
  button.previousElementSibling.hidden = true
  button.onclick = () => openList(button.dataset.itens.split(' ').map(id =>
    document.getElementById(id).querySelector('input')))
}
review.onclick = () => openList()
list.querySelector('.continuar').onclick = () => {
  list.close()
  catalog.open = true
  categories.querySelector('[aria-current]').focus()
  categories.scrollIntoView()
}
window.addEventListener('pageshow', updateList)
updateList()


// Demonstrações reais: o app sinaliza estar pronto, sem assumir que iframe load é sucesso.
const demoModal = document.querySelector('#cardapio-modal')
const demoFrame = demoModal.querySelector('iframe')
const demoClose = demoModal.querySelector('.demo-close')
const demoLoad = demoModal.querySelector('.demo-load')
const demoLinks = document.querySelectorAll('[data-open-cardapio]')
let demoOpener, demoTimer
function trustedReady(event,frame,slug) {
  return event.source === frame.contentWindow &&
    event.origin === new URL(frame.src).origin &&
    event.data?.type === 'banca-cardapio-ready' && event.data.slug === slug
}
if (typeof demoModal.showModal === 'function') {
  for (const link of demoLinks) {
    link.setAttribute('aria-haspopup', 'dialog')
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      if (demoModal.open) return
      demoOpener = link
      demoModal.querySelector('#demo-modal-title').textContent = link.dataset.demoName
      demoModal.querySelectorAll('a').forEach(a => { a.href = link.href })
      demoFrame.title = 'Demonstração externa de ' + link.dataset.demoName
      demoLoad.hidden = false
      demoLoad.querySelector('p').textContent = 'Carregando cardápio…'
      demoFrame.src = link.href
      demoModal.showModal()
      demoClose.focus({preventScroll: true})
      clearTimeout(demoTimer)
      demoTimer = setTimeout(() => { if (demoModal.open && !demoLoad.hidden) demoLoad.querySelector('p').textContent = 'Não foi possível carregar o cardápio. Tenta abrir em outra aba.' }, 9000)
    })
  }
  demoClose.addEventListener('click', () => demoModal.close())
  demoModal.addEventListener('close', () => {
    clearTimeout(demoTimer)
    demoFrame.removeAttribute('src')
    demoLoad.hidden = false
    demoOpener?.focus({preventScroll: true})
  })
  window.addEventListener('message', event => {
    if (demoModal.open && demoFrame.hasAttribute('src') && trustedReady(event,demoFrame,demoOpener.dataset.demoSlug)) {
      clearTimeout(demoTimer)
      demoLoad.hidden = true
    }
  })
}

const desktopDemo = matchMedia('(min-width: 960px)')
for (const figure of document.querySelectorAll('.bc-menu-shot[data-demo-slug]')) {
  const phone = figure.querySelector('.demo-live')
  const still = figure.querySelector('.demo-still')
  const caption = figure.querySelector('.demo-caption')
  let nearPhone = !('IntersectionObserver' in window)
  function syncPhone() {
    if (!desktopDemo.matches) {
      phone.hidden = true
      phone.removeAttribute('src')
      still.hidden = false
      caption.textContent = 'Prévia do cardápio'
      return
    }
    if (nearPhone && !phone.hasAttribute('src')) phone.src = phone.dataset.src
  }
  window.addEventListener('message',event => {
    if (!desktopDemo.matches || !phone.hasAttribute('src') || !trustedReady(event,phone,figure.dataset.demoSlug)) return
    phone.hidden = false
    still.hidden = true
    caption.textContent = 'Cardápio interativo · experimenta montar um pedido'
  })
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      nearPhone = true
      syncPhone()
    }, {rootMargin:'300px'}).observe(phone.parentElement)
  }
  desktopDemo.addEventListener('change',syncPhone)
  syncPhone()
}
