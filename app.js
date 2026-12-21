function openModule(id) {
  currentModule = id;
  document.getElementById('homeView').classList.add('hidden');
  const container = document.getElementById('modulesContainer');
  container.innerHTML = `<div class="module active">${moduleRenderers[id]()}</div>`;
  window.scrollTo(0, 0);
}

function closeModule() {
  currentModule = null;
  document.getElementById('homeView').classList.remove('hidden');
  document.getElementById('modulesContainer').innerHTML = '';
  window.scrollTo(0, 0);
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

function submitOutage() {
  const area = document.getElementById('outageArea').value.trim();
  if (!area) return showToast('Please enter your area');
  showToast('✅ Outage reported for ' + area + '. Thank you!');
  document.getElementById('outageArea').value = '';
}

function submitSafety() {
  const loc = document.getElementById('safetyLoc').value.trim();
  if (!loc) return showToast('Please enter location');
  showToast('✅ Alert posted. Stay safe!');
  document.getElementById('safetyLoc').value = '';
}

function submitPrice() {
  const item = document.getElementById('priceItem').value.trim();
  if (!item) return showToast('Please enter item name');
  showToast('✅ Price update submitted. Community will see it soon!');
}

function submitJob() {
  const title = document.getElementById('jobTitle').value.trim();
  if (!title) return showToast('Please enter job title');
  showToast('✅ Job posted successfully!');
}

function checkScam() {
  const input = document.getElementById('scamInput').value.trim().toLowerCase();
  const result = document.getElementById('scamResult');
  if (!input) return showToast('Enter a number or link');
  const suspicious = ['gift', 'prize', 'job offer', 'otp', 'investment', 'bitcoin', 'forex', 'loan approved', 'free money'];
  const isBad = suspicious.some(w => input.includes(w)) ||
                (input.startsWith('http') && !input.includes('gov.ng') && !input.includes('com.ng'));
  if (isBad || input.length < 8) {
    result.innerHTML = `<div class="result-box result-danger">⚠️ <strong>High Risk Detected</strong><br>This looks suspicious. Do not send money or share personal info.</div>`;
  } else if (input.match(/^0[7-9][0-1]\d{8}$/)) {
    result.innerHTML = `<div class="result-box result-unknown">ℹ️ Number format looks valid.<br>Still verify the caller independently before acting.</div>`;
  } else {
    result.innerHTML = `<div class="result-box result-safe">✅ No immediate red flags found.<br>Always stay vigilant.</div>`;
  }
}

function contactArtisan(name) {
  showToast('📞 Opening chat with ' + name + ' (demo)');
}

function registerArtisan() {
  const name = document.getElementById('artisanName').value.trim();
  if (!name) return showToast('Please enter your name');
  showToast('✅ Registration received! We will verify and list you soon.');
}

function submitWaste() {
  const loc = document.getElementById('wasteLoc').value.trim();
  if (!loc) return showToast('Please enter location');
  showToast('✅ Issue reported. Local authorities / community notified.');
}

document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    item.classList.add('active');
    const view = item.dataset.view;
    if (view === 'home') closeModule();
    else if (view === 'alerts') showToast('🔔 Alerts center coming in next update');
    else if (view === 'saved') showToast('⭐ Your saved items will appear here');
    else showToast('👤 Profile & settings coming soon');
  });
});

renderHome();

const cities = ['Lagos', 'Abuja', 'Port Harcourt', 'Kano', 'Ibadan', 'Enugu'];
document.getElementById('locationBadge').addEventListener('click', () => {
  const next = cities[Math.floor(Math.random() * cities.length)];
  document.getElementById('locationBadge').innerHTML = '📍 ' + next;
  showToast('Location set to ' + next);
});
