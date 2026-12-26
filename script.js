const isHome = (path) => path.endsWith('/') || path.endsWith('/index.html');

if (isHome(location.pathname))
     sessionStorage.removeItem('fromHome');

document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link || link.target === '_blank') return;

    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin) return;
    if (/\.(jpg|jpeg|png|pdf)$/i.test(url.pathname)) return;
    if (url.pathname === location.pathname && url.hash) return;
    if (isHome(location.pathname)) {
        if (isHome(url.pathname)) {
            e.preventDefault();          
            window.scrollTo(0, 0);
        } else {
            sessionStorage.setItem('fromHome', 'yes'); 
        }
        return;
    }
    e.preventDefault();

    if (isHome(url.pathname) && sessionStorage.getItem('fromHome')) {
        history.back();                  
    } else {
        location.replace(url.href);      
    }
});