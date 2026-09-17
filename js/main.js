const viewport = document.getElementById('viewport');
const sections = Array.from(document.querySelectorAll('.section'));
const navButtons = Array.from(document.querySelectorAll('#bottomNav button'));
viewport.addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); viewport.scrollLeft += e.deltaY; } }, { passive: false });
navButtons.forEach(btn => btn.addEventListener('click', () => { viewport.scrollTo({ left: document.getElementById(btn.dataset.target).offsetLeft, behavior: 'smooth' }); }));
window.addEventListener('keydown', (e) => {
    const idx = sections.findIndex(s => Math.abs(s.offsetLeft - viewport.scrollLeft) < 10);
    if (e.key === 'ArrowRight' && idx < sections.length - 1) viewport.scrollTo({ left: sections[idx+1].offsetLeft, behavior:'smooth' });
    else if (e.key === 'ArrowLeft' && idx > 0) viewport.scrollTo({ left: sections[idx-1].offsetLeft, behavior:'smooth' });
});
let ticking = false;
viewport.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(() => {
        const current = sections.reduce((c,s) => Math.abs(s.offsetLeft-viewport.scrollLeft) < Math.abs(c.offsetLeft-viewport.scrollLeft) ? s : c, sections[0]);
        navButtons.forEach(b => b.classList.toggle('active', b.dataset.target === current.id));
        ticking = false;
    }); ticking = true; }
});
document.querySelectorAll('.lang-toggle button').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('.lang-toggle button').forEach(b => b.classList.remove('active')); btn.classList.add('active');
}));