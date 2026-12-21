moduleRenderers.scam = function() {
  const list = MOCK.scams.map(s => `
    <div class="list-item">
      <div class="icon-box">⚠️</div>
      <div class="content">
        <div class="title">${s.type}</div>
        <div class="meta">${s.desc}</div>
      </div>
    </div>
  `).join('');
  return `
    <div class="module-header">
      <button class="back-btn" onclick="closeModule()">←</button>
      <div class="module-title">🕵️ Scam Shield</div>
    </div>
    <p class="module-desc">Check suspicious numbers or links before you act.</p>
    <div class="card">
      <h3>🔍 Quick Check</h3>
      <div class="form-group">
        <label>Phone Number or Link</label>
        <input type="text" id="scamInput" placeholder="0803... or https://..." />
      </div>
      <button class="btn btn-primary" onclick="checkScam()">Check Now</button>
      <div id="scamResult"></div>
    </div>
    <div class="card">
      <h3>🚨 Common Scams Right Now</h3>
      ${list}
    </div>
    <div class="tip"><strong>Golden rule:</strong> No legitimate company will ever ask you to pay money to receive a job, refund, or prize.</div>
  `;
};

moduleRenderers.health = function() {
  const emerg = MOCK.health.emergency.map(e => `
    <div class="list-item">
      <div class="icon-box">🆘</div>
      <div class="content">
        <div class="title">${e.name}</div>
        <div class="meta" style="font-size:1.1rem;font-weight:700;color:var(--green)">${e.num}</div>
      </div>
    </div>
  `).join('');
  const fac = MOCK.health.facilities.map(f => `
    <div class="list-item">
      <div class="icon-box">🏥</div>
      <div class="content">
        <div class="title">${f.name}</div>
        <div class="meta">${f.type} • ${f.area}</div>
      </div>
    </div>
  `).join('');
  return `
    <div class="module-header">
      <button class="back-btn" onclick="closeModule()">←</button>
      <div class="module-title">🏥 Health Finder</div>
    </div>
    <p class="module-desc">Emergency numbers and nearby healthcare options.</p>
    <div class="card"><h3>🆘 Emergency Hotlines</h3>${emerg}</div>
    <div class="card"><h3>📍 Notable Facilities</h3>${fac}</div>
    <div class="tip">For non-emergencies, many pharmacies now offer basic consultations. Keep a small first-aid kit at home.</div>
  `;
};

moduleRenderers.services = function() {
  const list = MOCK.services.map(s => `
    <div class="list-item">
      <div class="icon-box">🔧</div>
      <div class="content">
        <div class="title">${s.name} ${s.verified ? '✅' : ''}</div>
        <div class="meta">${s.skill} • ${s.area} • ⭐ ${s.rating}</div>
      </div>
      <button class="btn btn-outline btn-sm" onclick="contactArtisan('${s.name}')">Contact</button>
    </div>
  `).join('');
  return `
    <div class="module-header">
      <button class="back-btn" onclick="closeModule()">←</button>
      <div class="module-title">🔧 Find Artisan</div>
    </div>
    <p class="module-desc">Connect with verified local service providers.</p>
    <div class="card"><h3>👷 Available Near You</h3>${list}</div>
    <div class="card">
      <h3>➕ Register as Artisan</h3>
      <div class="form-group"><label>Your Name</label><input type="text" id="artisanName" placeholder="Full name" /></div>
      <div class="form-group"><label>Skill</label>
        <select id="artisanSkill">
          <option>Electrician</option><option>Plumber</option><option>Mechanic</option>
          <option>Generator Repair</option><option>AC / Fridge Technician</option>
          <option>Carpenter</option><option>Painter</option>
        </select>
      </div>
      <div class="form-group"><label>Area</label><input type="text" id="artisanArea" placeholder="e.g. Surulere" /></div>
      <button class="btn btn-primary" onclick="registerArtisan()">Register</button>
    </div>
  `;
};

moduleRenderers.waste = function() {
  return `
    <div class="module-header">
      <button class="back-btn" onclick="closeModule()">←</button>
      <div class="module-title">🗑️ Waste & Water</div>
    </div>
    <p class="module-desc">Report waste issues, blocked drains, and water problems.</p>
    <div class="card">
      <h3>📢 Report an Issue</h3>
      <div class="form-group"><label>Type of Problem</label>
        <select id="wasteType">
          <option>Uncollected Refuse</option><option>Blocked Drainage</option>
          <option>Flooding</option><option>Dirty / Contaminated Water</option>
          <option>Broken Pipe / Leakage</option>
        </select>
      </div>
      <div class="form-group"><label>Location</label><input type="text" id="wasteLoc" placeholder="Street / Landmark" /></div>
      <div class="form-group"><label>Description</label><textarea id="wasteNote" rows="2" placeholder="Additional details..."></textarea></div>
      <button class="btn btn-primary" onclick="submitWaste()">Submit Report</button>
    </div>
    <div class="card">
      <h3>💡 Practical Tips</h3>
      ${MOCK.waste.tips.map(t => `<div class="tip">${t}</div>`).join('')}
    </div>
  `;
};
