// The menu slides down when it opens and back up when it closes. The movement is in Menu.css.
export function openMenu(menu) {
  menu.showModal()
  menu.getBoundingClientRect() // Start from the hidden position.
  menu.dataset.shown = ''
}

export async function closeMenu(menu) {
  delete menu.dataset.shown
  await Promise.allSettled(menu.getAnimations().map((a) => a.finished))
  if (!('shown' in menu.dataset)) menu.close()
}
