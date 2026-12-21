let currentModule = null;
let savedItems = JSON.parse(localStorage.getItem('naijafix_saved') || '[]');

function renderHome() {
  const grid = document.getElementById('problemGrid');
  grid.innerHTML = PROBLEMS.map(p => `
    <div class="problem-card" data-id="${p.id}" onclick="openModule('${p.id}')">
      ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
      <span class="icon">${p.icon}</span>
      <div class="name">${p.name}</div>
    </div>
  `).join('');
}

const moduleRenderers = {};

moduleRenderers.power = function() {
  const areas = MOCK.power.areas.map(a => {
    const cls = a.status === 'ok' ? 'status-ok' : a.status === 'warn' ? 'status-warn' : 'status-bad';
    const label = a.status === 'ok' ? 'Light On' : a.status === 'warn' ? 'Unstable' : 'No Light';
    return `<div class="list-item"><div class="icon-box">⚡</div><div class="content"><div class="title">${a.name} <span class="status ${cls}">${label}</span></div><div class="meta">${a.note}</div></div></div>`;
  }).join('');
  return `
    <div class="module-header"><button class="back-btn" onclick="closeModule()">←</button><div class="module-title">⚡ Power Outages</div></div>
    <p class="module-desc">Report blackouts in your area and see live community status.</p>
    <div class="card"><h3>📍 Area Status (Lagos)</h3>${areas}</div>
    <div class="card"><h3>📢 Report Outage</h3>
      <div class="form-group"><label>Your Area / Landmark</label><input type="text" id="outageArea" placeholder="e.g. Ikeja GRA, near Shoprite" /></div>
      <div class="form-group"><label>Status</label><select id="outageStatus"><option value="bad">Complete Blackout</option><option value="warn">On and Off</option><option value="ok">Light Restored</option></select></div>
      <button class="btn btn-primary" onclick="submitOutage()">Submit Report</button>
    </div>
    <div class="card"><h3>💡 Survival Tips</h3>${MOCK.power.tips.map(t => `<div class="tip">${t}</div>`).join('')}</div>
  `;
};

moduleRenderers.safety = function() {
  const routes = MOCK.safety.routes.map(r => {
    const cls = r.risk === 'High' ? 'status-bad' : 'status-warn';
    return `<div class="list-item"><div class="icon-box">🛣️</div><div class="content"><div class="title">${r.from} → ${r.to} <span class="status ${cls}">${r.risk} Risk</span></div><div class="meta">${r.note}</div></div></div>`;
  }).join('');
  return `
    <div class="module-header"><button class="back-btn" onclick="closeModule()">←</button><div class="module-title">🛡️ Safe Travel</div></div>
    <p class="module-desc">Crowdsourced road & security alerts for major routes.</p>
    <div class="card"><h3>🚦 Popular Routes</h3>${routes}</div>
    <div class="card"><h3>📢 Share Alert</h3>
      <div class="form-group"><label>Route / Location</label><input type="text" id="safetyLoc" placeholder="e.g. Lagos-Ibadan Expressway KM 45" /></div>
      <div class="form-group"><label>Type of Issue</label><select id="safetyType"><option>Heavy Traffic</option><option>Bad Road / Potholes</option><option>Accident</option><option>Security Concern</option><option>Roadblock / Checkpoint</option></select></div>
      <div class="form-group"><label>Details (optional)</label><textarea id="safetyNote" rows="2" placeholder="Brief description..."></textarea></div>
      <button class="btn btn-primary" onclick="submitSafety()">Post Alert</button>
    </div>
    <div class="tip"><strong>Safety first:</strong> Avoid night travel on high-risk highways. Share your live location with family when traveling long distances.</div>
  `;
};

moduleRenderers.prices = function() {
  const items = MOCK.prices.items.map(i => `
    <div class="price-item"><div><strong>${i.name}</strong></div><div style="text-align:right"><div style="font-weight:700">${i.price}</div><div class="price-change ${i.up ? 'price-up' : 'price-down'}">${i.change}</div></div></div>
  `).join('');
  return `
    <div class="module-header"><button class="back-btn" onclick="closeModule()">←</button><div class="module-title">🛒 Price Watch</div></div>
    <p class="module-desc">Community-updated prices from major markets.</p>
    <div class="card"><h3>📊 Current Market Prices</h3>${items}</div>
    <div class="card"><h3>➕ Update a Price</h3>
      <div class="form-group"><label>Item</label><input type="text" id="priceItem" placeholder="e.g. Rice 50kg" /></div>
      <div class="form-group"><label>Price (₦)</label><input type="number" id="priceValue" placeholder="78000" /></div>
      <div class="form-group"><label>Market / Area</label><input type="text" id="priceMarket" placeholder="e.g. Mile 12, Lagos" /></div>
      <button class="btn btn-primary" onclick="submitPrice()">Submit Price</button>
    </div>
  `;
};

moduleRenderers.jobs = function() {
  const jobs = MOCK.jobs.map(j => `
    <div class="list-item"><div class="icon-box">💼</div><div class="content"><div class="title">${j.title}</div><div class="meta">${j.company} • ${j.loc} • ${j.type}</div><div class="meta" style="color:var(--green);font-weight:600;margin-top:4px">${j.pay}</div></div></div>
  `).join('');
  return `
    <div class="module-header"><button class="back-btn" onclick="closeModule()">←</button><div class="module-title">💼 Jobs & Gigs</div></div>
    <p class="module-desc">Local opportunities and freelance work near you.</p>
    <div class="card"><h3>🔥 Latest Openings</h3>${jobs}</div>
    <div class="card"><h3>📝 Post a Job / Gig</h3>
      <div class="form-group"><label>Job Title</label><input type="text" id="jobTitle" placeholder="e.g. Delivery Rider" /></div>
      <div class="form-group"><label>Location</label><input type="text" id="jobLoc" placeholder="Lagos / Remote" /></div>
      <div class="form-group"><label>Pay Range</label><input type="text" id="jobPay" placeholder="₦50k–80k" /></div>
      <button class="btn btn-primary" onclick="submitJob()">Post Opportunity</button>
    </div>
  `;
};

moduleRenderers.data = function() {
  const nets = MOCK.networks.map(n => `
    <div class="list-item"><div class="icon-box">📶</div><div class="content"><div class="title">${n.name} <span class="status status-info">${n.strength}</span></div><div class="meta">${n.data}</div><div class="meta" style="font-weight:600;margin-top:2px">${n.plan}</div></div></div>
  `).join('');
  return `
    <div class="module-header"><button class="back-btn" onclick="closeModule()">←</button><div class="module-title">📶 Data & Network</div></div>
    <p class="module-desc">Find the best network and cheapest data plans.</p>
    <div class="card"><h3>📡 Network Snapshot</h3>${nets}</div>
    <div class="tip"><strong>Pro tip:</strong> Use dual SIM. Put your main number on the strongest network in your area and use the other for cheap data plans.</div>
    <div class="card"><h3>📴 Data Saving Tips</h3><ul style="padding-left:18px;font-size:0.9rem;color:var(--gray)"><li style="margin-bottom:6px">Download videos & music on Wi-Fi only</li><li style="margin-bottom:6px">Use Opera Mini or data-saving browsers</li><li style="margin-bottom:6px">Turn off auto-play on social media</li><li>Use WhatsApp Web on PC when possible</li></ul></div>
  `;
};
