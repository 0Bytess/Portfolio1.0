// Intercept header nav clicks, play background animation, then navigate
document.addEventListener('DOMContentLoaded', function () {
  // Check whether the requested background image exists; if it doesn't, apply a readable fallback.
  (function checkBackgroundImage(){
    const img = new Image();
    img.onload = function(){ /* image is present - nothing to do */ };
    img.onerror = function(){
      document.querySelectorAll('.home').forEach(el => {
        el.style.backgroundImage = 'linear-gradient(rgba(0,0,0,0.85), rgba(0,0,0,0.2))';
        el.style.backgroundSize = 'cover';
        el.style.backgroundRepeat = 'no-repeat';
      });
      console.warn('/codebg.jpg not found — using gradient fallback');
    };
    img.src = '/codebg.jpg';
  })();
  const overlay = document.createElement('div');
  overlay.className = 'page-transition-overlay';
  document.body.appendChild(overlay);

  const navLinks = document.querySelectorAll('header nav a');
  // site order (kept for possible future use)
  const pageOrder = ['/', '/services.html', '/skills.html', '/education.html', '/experience.html', '/contact.html'];

  function isExternal(href, el){
    if(!href) return true;
    if(href.startsWith('#')) return true;
    if(href.startsWith('mailto:') || href.startsWith('tel:')) return true;
    if(el.target === '_blank') return true;
    // absolute external origin
    try{
      const u = new URL(href, window.location.href);
      return u.origin !== window.location.origin;
    }catch(e){
      return false;
    }
  }

  function handleNav(e){
    const el = e.currentTarget;
    const href = el.getAttribute('href');
    if(isExternal(href, el)) return; // let default
    e.preventDefault();

    // show hacker-like loading overlay
    try{
      overlay.innerHTML = '<div class="loader"><div class="term">LOADING</div><div class="typing">INIT SEQUENCE</div></div>';
      overlay.classList.add('loading');
      // navigate after loader plays
      const timeout = 1100;
      setTimeout(function(){ window.location.href = href; }, timeout);
    }catch(err){
      window.location.href = href;
    }
  }

  navLinks.forEach(a => a.addEventListener('click', handleNav));
});
