(function () {
  const d = window.BTC_DATA;

  // Render facts
  const fg = document.getElementById('facts-grid');
  fg.innerHTML = d.facts.map(f =>
    `<div class="fact"><div class="k">${f.k}</div><div class="v">${f.v}</div></div>`
  ).join('');

  // How it works
  const hl = document.getElementById('how-list');
  hl.innerHTML = d.how.map(h =>
    `<li><strong>${h.title}.</strong> ${h.body}</li>`
  ).join('');

  // Halvings
  const tb = document.querySelector('#halvings-table tbody');
  tb.innerHTML = d.halvings.map(h =>
    `<tr><td>${h.date}</td><td>${h.block}</td><td>${h.reward}</td><td>${h.note}</td></tr>`
  ).join('');

  // Timeline
  const tl = document.getElementById('timeline-list');
  tl.innerHTML = d.timeline.map(t =>
    `<li><span class="year">${t.year}</span>${t.text}</li>`
  ).join('');

  // Live price
  const fmtUSD = (n) => '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 });
  const fmtMcap = (n) => {
    if (n >= 1e12) return '$' + (n / 1e12).toFixed(2) + 'T';
    if (n >= 1e9)  return '$' + (n / 1e9).toFixed(2) + 'B';
    if (n >= 1e6)  return '$' + (n / 1e6).toFixed(2) + 'M';
    return '$' + n.toLocaleString('en-US');
  };

  async function loadPrice() {
    try {
      const url = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_last_updated_at=true';
      const res = await fetch(url);
      if (!res.ok) throw new Error('http ' + res.status);
      const j = await res.json();
      const b = j.bitcoin;
      document.getElementById('price').textContent = fmtUSD(b.usd);
      document.getElementById('mcap').textContent = fmtMcap(b.usd_market_cap);
      const ch = b.usd_24h_change;
      const chEl = document.getElementById('change');
      const sign = ch >= 0 ? '▲' : '▼';
      chEl.textContent = `${sign} ${Math.abs(ch).toFixed(2)}% (24h)`;
      chEl.classList.toggle('up', ch >= 0);
      chEl.classList.toggle('down', ch < 0);
      const dt = new Date(b.last_updated_at * 1000);
      document.getElementById('updated').textContent = dt.toLocaleTimeString();
    } catch (e) {
      document.getElementById('price').textContent = 'unavailable';
      document.getElementById('change').textContent = '';
      document.getElementById('mcap').textContent = '—';
      document.getElementById('updated').textContent = '—';
    }
  }

  loadPrice();
  setInterval(loadPrice, 60000);
})();
