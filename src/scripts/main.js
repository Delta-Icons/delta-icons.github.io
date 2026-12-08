import { initIcons, showCatalogError, showIconCount } from './icons.js'
import { syncPolicyDialog } from './privacy.js'

function staggerShapes() {
  const shapes = Array.from(document.querySelectorAll('.intro-shapes i'))
  for (let order = 0; shapes.length; order++) {
    const index = Math.floor(Math.random() * shapes.length)
    const [shape] = shapes.splice(index, 1)
    shape.style.setProperty('--appear-delay', order * 85 + 'ms')
  }
}

async function showPage() {
  // The window load event includes the phone artwork referenced by SVG <use>.
  const artworkLoaded = document.readyState === 'complete' || new Promise(resolve => {
    window.addEventListener('load', resolve, { once: true })
  })
  const [catalog] = await Promise.allSettled([
    initIcons(),
    artworkLoaded,
    document.fonts.load('1em hk_grotesk_regular'),
    document.fonts.load('bold 1em now_alt_bold')
  ])
  staggerShapes()
  document.documentElement.classList.remove('page-loading')
  if (catalog.status === 'fulfilled') showIconCount(catalog.value)
  else showCatalogError()
  syncPolicyDialog()
}

showPage()
