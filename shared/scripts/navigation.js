const menus = [...document.querySelectorAll('.tools details')];
function dismiss(menu, returnFocus) {
  if (returnFocus) menu.querySelector('summary').focus();
  menu.open = false;
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') menus.filter(menu => menu.open).forEach(menu => dismiss(menu, true));
});
document.addEventListener('click', event => {
  menus.filter(menu => menu.open && (!menu.contains(event.target) || event.target.closest('a'))).forEach(menu => dismiss(menu, false));
});
