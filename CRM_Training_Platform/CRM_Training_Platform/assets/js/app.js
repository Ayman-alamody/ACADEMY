const traineeInput = document.getElementById('traineeName');
const progressText = document.getElementById('progressText');
const progressBar = document.getElementById('progressBar');
const saveState = document.getElementById('saveState');
const STORAGE_KEY = 'cc_crm_training_portal_v1';

function readLabProgress() {
  try {
    const raw = localStorage.getItem('crm_training_lab_v3');
    if (!raw) return 0;
    const state = JSON.parse(raw);
    const completed = Array.isArray(state.completed) ? state.completed.length : 0;
    return Math.min(100, Math.round((completed / 8) * 100));
  } catch (e) { return 0; }
}
function updateProgress() {
  const percent = readLabProgress();
  if (progressText) progressText.textContent = percent + '%';
  if (progressBar) progressBar.style.width = percent + '%';
}
function loadProfile() {
  try {
    const profile = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (traineeInput) traineeInput.value = profile.name || '';
  } catch (e) {}
}
function saveProfile() {
  const profile = {name: traineeInput.value.trim()};
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  if (saveState) {
    saveState.textContent = 'تم حفظ الاسم على هذا الجهاز';
    saveState.classList.add('saved');
  }
}
if (traineeInput) {
  loadProfile();
  traineeInput.addEventListener('input', saveProfile);
}
updateProgress();

const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
if (menuToggle && sidebar) {
  menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
  document.querySelectorAll('.side-nav a').forEach(link => link.addEventListener('click', () => sidebar.classList.remove('open')));
}
document.querySelectorAll('.side-nav a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.side-nav a').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
  });
});
window.addEventListener('storage', updateProgress);
