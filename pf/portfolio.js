// 화면의 위쪽을 기준으로 현재 읽고 있는 항목을 표시한다.
const menu = [...document.querySelectorAll('.track a')].map(link => ({
  link, target: document.getElementById(link.hash.slice(1))
}))
let highlighted
function trackSection() {
  const edge = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 40
  const atBottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
  const requested = menu.find(item => item.link.hash === location.hash &&
    item.target.getBoundingClientRect().top >= edge - 42)
  const current = atBottom ? (requested || menu.at(-1))
    : menu.filter(item => item.target.getBoundingClientRect().top <= edge).at(-1)
  if (highlighted === current) return
  highlighted?.link.removeAttribute('aria-current')
  current?.link.setAttribute('aria-current','location')
  highlighted = current
}
window.addEventListener('scroll', trackSection, {passive:true})
window.addEventListener('resize', trackSection)
window.addEventListener('hashchange', trackSection)
window.addEventListener('pageshow',trackSection)
trackSection()

const copyButton = document.getElementById('copy')
if (copyButton) {
  let timer
  copyButton.onclick = async () => {
    const address = document.querySelector('.email a')
    const status = document.getElementById('copied')
    clearTimeout(timer)
    try {
      await navigator.clipboard.writeText(address.textContent)
      status.textContent = '이메일을 복사했습니다.'
    } catch {
      const range = document.createRange()
      range.selectNodeContents(address)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      status.textContent = '선택된 주소를 복사해 주세요.'
    }
    timer = setTimeout(() => { status.textContent = '' }, 3500)
  }
}

const gallery = document.querySelector('.gallery')
if (gallery) {
  const viewer = gallery.querySelector('.viewer')
  const slides = [...viewer.querySelectorAll('.slide')]
  const thumbs = [...gallery.querySelectorAll('.thumbs button')]
  const [prev,next] = gallery.querySelectorAll('.gallery-controls button')
  const status = gallery.querySelector('.gallery-controls span')
  let current = 0
  function show(index) {
    current = (index + slides.length) % slides.length
    slides.forEach((slide,i) => {
      slide.hidden = current !== i
      thumbs[i].setAttribute('aria-pressed', i === current)
    })
    viewer.classList.toggle('phone-view', slides[current].getAttribute('href').includes('mobile'))
    status.textContent = (current+1)+' / '+slides.length+'　'+slides[current].dataset.title
  }
  viewer.classList.add('ready')
  prev.onclick = () => show(current-1)
  next.onclick = () => show(current+1)
  thumbs.forEach((button,i) => button.onclick = () => show(i))
  gallery.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight'].includes(event.key)) return
    event.preventDefault()
    show(current + (event.key === 'ArrowRight' ? 1 : -1))
  })
  let start
  viewer.addEventListener('touchstart',event => {start=event.touches[0]}, {passive:true})
  viewer.addEventListener('touchend',event => {
    if (!start) return
    const dx=event.changedTouches[0].clientX-start.clientX
    const dy=event.changedTouches[0].clientY-start.clientY
    if (Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.5) show(current+(dx<0?1:-1))
    start=null
  },{passive:true})
  show(0)
}
