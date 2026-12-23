// Interactive Architecture Tabs
document.querySelectorAll('.arch-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.pane;
    document.querySelectorAll('.arch-tab').forEach((t) => t.classList.remove('active'));
    document.querySelectorAll('.arch-pane').forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    const pane = document.getElementById(target);
    if (pane) pane.classList.add('active');
  });
});

// Commercial Systems Category Filter
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.system-card').forEach((card) => {
      const cats = (card.dataset.category || '').split(' ');
      if (filter === 'all' || cats.includes(filter)) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Mobile Navigation Toggle
const mobileBtn = document.getElementById('mobile-toggle');
const navList = document.getElementById('nav-links');
if (mobileBtn && navList) {
  mobileBtn.addEventListener('click', () => {
    navList.classList.toggle('mobile-open');
  });
  navList.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navList.classList.remove('mobile-open'));
  });
}

// Copy Email with Toast Notification
const copyBtn = document.getElementById('copy-email-btn');
const toast = document.getElementById('toast');
function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2400);
}

if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('spsingh8477@gmail.com');
      showToast('Copied: spsingh8477@gmail.com');
    } catch {
      showToast('Email: spsingh8477@gmail.com');
    }
  });
}

// ATS Resume Modal & Print
const resumeModal = document.getElementById('resume-modal');
document.querySelectorAll('[data-open-resume]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (resumeModal) resumeModal.classList.add('open');
  });
});
const closeModalBtn = document.getElementById('close-resume-modal');
if (closeModalBtn && resumeModal) {
  closeModalBtn.addEventListener('click', () => resumeModal.classList.remove('open'));
  resumeModal.addEventListener('click', (e) => {
    if (e.target === resumeModal) resumeModal.classList.remove('open');
  });
}
const printBtn = document.getElementById('print-resume-btn');
if (printBtn) {
  printBtn.addEventListener('click', () => window.print());
}
