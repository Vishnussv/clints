const CLIENT_OS_AUTH_KEY = 'client_os_logged_in';
const CLIENT_OS_USER_KEY = 'client_os_user';
const CLIENT_OS_USERNAME = 'vishnu';
const CLIENT_OS_PASSWORD = '8574';

(function setupAuth() {
  const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const isLoginPage = currentPage === 'index.html';
  const isLoggedIn = sessionStorage.getItem(CLIENT_OS_AUTH_KEY) === 'true';

  if (!isLoginPage && !isLoggedIn) {
    const nextPage = currentPage + window.location.search + window.location.hash;
    window.location.replace('index.html?next=' + encodeURIComponent(nextPage));
    return;
  }

  if (isLoginPage && isLoggedIn) {
    window.location.replace('dashboard.html');
    return;
  }

  window.ClientOSAuth = {
    login(username, password) {
      if (username.trim() === CLIENT_OS_USERNAME && password === CLIENT_OS_PASSWORD) {
        sessionStorage.setItem(CLIENT_OS_AUTH_KEY, 'true');
        sessionStorage.setItem(CLIENT_OS_USER_KEY, username.trim());
        const params = new URLSearchParams(window.location.search);
        const next = params.get('next') || 'dashboard.html';
        window.location.href = next;
        return true;
      }

      return false;
    },

    logout() {
      sessionStorage.removeItem(CLIENT_OS_AUTH_KEY);
      sessionStorage.removeItem(CLIENT_OS_USER_KEY);
      window.location.href = 'index.html';
    }
  };
})();

function logout() {
  if (window.ClientOSAuth) {
    window.ClientOSAuth.logout();
  }
}
