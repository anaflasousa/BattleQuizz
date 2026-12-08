// Destaca no índice lateral a seção que está na tela
const links = [...document.querySelectorAll('.toc a[href^="#"]')];
const porId = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
const io = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
        if (!e.isIntersecting) return;
        links.forEach(l => l.classList.remove('on'));
        const alvo = porId.get(e.target.id);
        if (alvo) alvo.classList.add('on');
    });
}, { rootMargin: '-20% 0px -70% 0px' });
document.querySelectorAll('main section[id]').forEach(s => io.observe(s));