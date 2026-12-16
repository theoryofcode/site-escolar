const btnMenu = document.getElementById('btn-menu-mobile');
const menuPrincipal = document.getElementById('menu-principal');

if (btnMenu && menuPrincipal) {
  btnMenu.addEventListener('click', () => {
    const aberto = menuPrincipal.classList.toggle('ativo');
    btnMenu.setAttribute('aria-expanded', aberto);
  });
}

const itensSubmenu = document.querySelectorAll('.tem-submenu > a');

itensSubmenu.forEach((link) => {
  link.addEventListener('click', (evento) => {
    evento.preventDefault();
    const itemPai = link.parentElement;
    const jaAberto = itemPai.classList.contains('aberto');

    document.querySelectorAll('.tem-submenu').forEach((item) => {
      item.classList.remove('aberto');
      const a = item.querySelector('a');
      if (a) a.setAttribute('aria-expanded', 'false');
    });

    if (!jaAberto) {
      itemPai.classList.add('aberto');
      link.setAttribute('aria-expanded', 'true');
    }
  });
});

document.addEventListener('click', (evento) => {
  if (!evento.target.closest('#menu-principal')) {
    document.querySelectorAll('.tem-submenu').forEach((item) => {
      item.classList.remove('aberto');
      const a = item.querySelector('a');
      if (a) a.setAttribute('aria-expanded', 'false');
    });
  }
});
