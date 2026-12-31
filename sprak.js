// Språkmenyen: husk valget, og lukk menyen ved klikk utenfor eller Escape
{
  const m = document.querySelector('.sprak');
  m.addEventListener('click', e => {
    const a = e.target.closest('[data-sprak]');
    if (a) try { localStorage.setItem('sprak', a.dataset.sprak); } catch (e) {}
  });
  document.addEventListener('click', e => { if (!m.contains(e.target)) m.open = false; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && m.open) { m.open = false; m.querySelector('summary').focus(); } });
}
