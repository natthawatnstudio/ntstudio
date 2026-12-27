// NT-STUDIO Shared Script (LocalStorage Demo State)
const NTStudio = {
  getBalance() {
    return parseFloat(localStorage.getItem('nt_balance') || '0');
  },
  setBalance(amount) {
    localStorage.setItem('nt_balance', Math.max(0, amount).toFixed(2));
    this.updateUI();
  },
  getUser() {
    const raw = localStorage.getItem('nt_user');
    return raw ? JSON.parse(raw) : null;
  },
  login(username) {
    localStorage.setItem('nt_user', JSON.stringify({ name: username, role: 'Member' }));
    this.updateUI();
  },
  logout() {
    localStorage.removeItem('nt_user');
    this.updateUI();
    this.toast('ออกจากระบบเรียบร้อยแล้ว');
  },
  getOrders() {
    const raw = localStorage.getItem('nt_orders');
    return raw ? JSON.parse(raw) : [];
  },
  addOrder(item) {
    const orders = this.getOrders();
    orders.unshift({ ...item, date: new Date().toLocaleString('th-TH') });
    localStorage.setItem('nt_orders', JSON.stringify(orders));
  },
  toast(message) {
    let el = document.getElementById('nt-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'nt-toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  },
  updateUI() {
    const user = this.getUser();
    const bal = this.getBalance();
    document.querySelectorAll('[data-balance]').forEach(el => {
      el.textContent = bal.toLocaleString('th-TH', { minimumFractionDigits: 2 });
    });
    const loginNav = document.getElementById('nav-login-link');
    if (loginNav) {
      if (user) {
        loginNav.textContent = `👤 ${user.name}`;
      } else {
        loginNav.textContent = 'เข้าสู่ระบบ';
      }
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  NTStudio.updateUI();

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }
});
