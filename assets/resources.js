(() => {
  // Pages hosts the large manuals as parts. Only fetch them on a download request.
  const manual = document.querySelector('[data-pdf]')
  if (manual && window.fetch && URL.createObjectURL) {
    manual.addEventListener('click', async event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      if (manual.hasAttribute('aria-busy')) return
      manual.setAttribute('aria-busy', 'true')
      const {pdf, parts, size} = manual.dataset
      try {
        const files = await Promise.all(Array.from({length:Number(parts)}, async (_, i) => {
          const response = await fetch(pdf.replace(/\.pdf$/, '.' + i + '.bin'))
          if (!response.ok) throw Error('Manual unavailable')
          return response.blob()
        }))
        const file = new Blob(files, {type:'application/pdf'})
        if (file.size !== Number(size)) throw Error('Incomplete manual')
        const download = document.createElement('a')
        download.href = URL.createObjectURL(file)
        download.download = pdf.split('/').pop()
        download.click()
        setTimeout(() => URL.revokeObjectURL(download.href), 60000)
      } catch {
        location.assign(manual.href)
      } finally {
        manual.removeAttribute('aria-busy')
      }
    })
  }
  const dialog = document.querySelector('.viewer')
  if (!dialog?.showModal) return
  const title = dialog.querySelector('strong')
  const media = dialog.querySelector('.media')
  const external = dialog.querySelector('a')
  const [close, previous, next] = dialog.querySelectorAll('button')
  const photos = [...document.querySelectorAll('.resource-photos a')]
  let index = 0

  function showPhoto(position) {
    index = (position + photos.length) % photos.length
    const link = photos[index]
    const image = new Image()
    image.alt = link.querySelector('img').alt
    image.src = link.href
    title.textContent = image.alt + ' · ' + (index + 1) + ' / ' + photos.length
    external.href = link.href
    external.textContent = dialog.dataset.full + ' ↗'
    media.replaceChildren(image)
  }

  function showVideo(link) {
    const player = document.createElement('iframe')
    player.title = title.textContent = link.querySelector('span').textContent
    player.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'
    player.referrerPolicy = 'strict-origin-when-cross-origin'
    const id = new URL(link.href).searchParams.get('v')
    player.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0'
    external.href = link.href
    external.textContent = 'YouTube ↗'
    media.replaceChildren(player)
  }

  for (const link of document.querySelectorAll('.resources a[aria-haspopup="dialog"]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      const photo = photos.indexOf(link)
      previous.hidden = next.hidden = photo === -1
      if (photo === -1) showVideo(link)
      else showPhoto(photo)
      dialog.showModal()
      event.preventDefault()
    })
  }
  previous.onclick = () => showPhoto(index - 1)
  next.onclick = () => showPhoto(index + 1)
  close.onclick = () => dialog.close()
  dialog.onclose = () => media.replaceChildren()
  dialog.onclick = event => { if (event.target === dialog) dialog.close() }
  dialog.onkeydown = event => {
    if (previous.hidden) return
    if (event.key === 'ArrowLeft') showPhoto(index - 1)
    if (event.key === 'ArrowRight') showPhoto(index + 1)
  }
})()
