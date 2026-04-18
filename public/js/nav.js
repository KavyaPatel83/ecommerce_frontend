(function () {
  const root = document.documentElement.getAttribute('data-root') || '';

  window.renderTopNav = async function renderTopNav() {
    const mount = document.getElementById('site-header');
    if (!mount) return;
    let user = null;
    try {
      const me = await api('/api/me');
      user = me.user;
    } catch {
      user = null;
    }
    const isAdmin = user && user.role === 'admin';
    const cartLink = !user ? `${root}/login.html` : isAdmin ? `${root}/index.html` : `${root}/cart.html`;
    mount.innerHTML = `
      <div class="top-strip">
        <div class="container top-strip-inner">
          <span class="top-msg">Free delivery on orders above ₹500</span>
          <span class="top-links">
            <a href="${root}/index.html">Home</a>
            ${isAdmin ? `<a href="${root}/admin/index.html">Admin</a>` : ''}
          </span>
        </div>
      </div>
      <header class="main-header">
        <div class="container header-row">
          <a class="logo" href="${root}/index.html">Shop<span>Kart</span></a>
          <div class="search-wrap">
            <form class="search-form" id="header-search-form" action="${root}/index.html" method="get">
              <input type="search" name="q" placeholder="Search for products, brands and more" />
              <button type="submit" aria-label="Search">🔍</button>
            </form>
          </div>
          <nav class="header-actions">
            ${
              user
                ? `<div class="dropdown"><button type="button" class="nav-btn"><span class="nav-user-name"></span> ▾</button><div class="dropdown-menu"><a href="${root}/profile.html">My Info</a><a href="${root}/orders.html">My Orders</a><button type="button" id="nav-logout">Logout</button></div></div>`
                : `<a class="nav-btn outline" href="${root}/login.html">Login</a><a class="nav-link" href="${root}/register.html">Sign up</a>`
            }
            <a class="nav-cart" href="${cartLink}"><span class="cart-ic">${isAdmin ? '🏠' : '🛒'}</span> ${isAdmin ? 'Store' : 'Cart'}</a>
          </nav>
        </div>
      </header>
    `;
    const logout = document.getElementById('nav-logout');
    if (logout) {
      logout.addEventListener('click', async () => {
        await api('/api/logout', { method: 'POST' });
        location.href = `${root}/index.html`;
      });
    }
    const form = document.getElementById('header-search-form');
    if (form) {
      const input = form.querySelector('input[name="q"]');
      if (input) input.value = new URLSearchParams(location.search).get('q') || '';
      form.addEventListener('submit', (e) => {
        const qInput = form.querySelector('input[name="q"]');
        if (qInput && !String(qInput.value).trim()) e.preventDefault();
      });
    }
    const nameEl = mount.querySelector('.nav-user-name');
    if (nameEl && user) nameEl.textContent = user.full_name;
  };
})();
