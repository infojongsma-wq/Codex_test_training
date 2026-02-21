// Simple hash-based SPA router
export class Router {
  constructor() {
    this.routes = {};
    this.currentRoute = null;
    window.addEventListener('hashchange', () => this.handleRoute());
  }

  addRoute(path, handler) {
    this.routes[path] = handler;
  }

  handleRoute() {
    const hash = window.location.hash.slice(1) || 'dashboard';
    const parts = hash.split('/');
    const path = parts[0];
    const params = parts.slice(1);

    if (this.routes[path]) {
      this.currentRoute = path;
      this.routes[path](...params);
    } else if (this.routes['dashboard']) {
      this.currentRoute = 'dashboard';
      this.routes['dashboard']();
    }
  }

  navigate(path) {
    window.location.hash = '#' + path;
  }

  getCurrentRoute() {
    return this.currentRoute;
  }
}
