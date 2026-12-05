/* Proforma Invoice VC2026092805 — render & interactivity */
(function () {
  var Q = window.QUOTE || { items: [] };
  var rowsBox = document.getElementById('rows');

  function esc(s) {
    return String(s === null || s === undefined ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function num(v) { return String(v).replace(/[^0-9.\-]/g, ''); }
  function money(n) {
    return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  /* ---------- 渲染明细行 ---------- */
  function rowHTML(it) {
    var search = [it.no, it.model, it.type, it.desc].join(' ').toLowerCase();
    return '<div class="trow" data-type="' + esc(it.type) + '" data-q="' + esc(search) + '">' +
      '<span class="c-no">' + pad2(it.no) + '</span>' +
      '<span class="c-img"><span class="thumb"><img src="' + esc(it.img) + '" alt="' + esc(it.model) + '" width="104" height="104"></span></span>' +
      '<span class="p-main"><span class="p-model">' + esc(it.model) + '</span><span class="p-type">' + esc(it.type) + '</span></span>' +
      '<span class="c-desc"><span class="p-desc">' + esc(it.desc || '—') + '</span></span>' +
      '<span class="c-qty">' + esc(it.qty) + '</span>' +
      '<span class="c-unit"><b class="unit">' + esc(it.unit) + '</b></span>' +
      '<span class="c-amt">' + esc(it.total) + '</span>' +
      '</div>';
  }

  if (rowsBox) rowsBox.innerHTML = Q.items.map(rowHTML).join('');

  /* ---------- 统计数字 ---------- */
  var qtyTotal = Q.items.reduce(function (a, it) { return a + parseInt(num(it.qty), 10); }, 0);
  var amountTotal = Q.items.reduce(function (a, it) { return a + parseFloat(num(it.total)); }, 0);

  function setText(id, v) { var el = document.getElementById(id); if (el) el.textContent = v; }
  setText('statItems', Q.items.length);
  setText('statQty', qtyTotal.toLocaleString('en-US'));
  setText('subItems', Q.items.length);
  setText('subQty', qtyTotal.toLocaleString('en-US'));
  setText('subAmt', money(amountTotal));
  setText('grandAmt', money(amountTotal));
  setText('bankAmt', money(amountTotal));
  if (document.getElementById('heroAmt')) document.getElementById('heroAmt').textContent = money(amountTotal);

  /* ---------- 搜索与分类筛选 ---------- */
  var rows = Array.prototype.slice.call(document.querySelectorAll('.trow'));
  var q = document.getElementById('q');
  var cat = document.getElementById('cat');
  var cnt = document.getElementById('cnt');
  var empty = document.getElementById('empty');

  if (cat) {
    var seen = {}, types = [];
    rows.forEach(function (r) {
      var t = r.getAttribute('data-type');
      if (!seen[t]) { seen[t] = 0; types.push(t); }
      seen[t]++;
    });
    var all = document.createElement('option');
    all.value = '__all';
    all.textContent = 'All categories (' + rows.length + ')';
    cat.appendChild(all);
    types.forEach(function (t) {
      var o = document.createElement('option');
      o.value = t;
      o.textContent = t + ' (' + seen[t] + ')';
      cat.appendChild(o);
    });
  }

  function apply() {
    var kw = (q && q.value ? q.value : '').trim().toLowerCase();
    var c = cat ? cat.value : '__all';
    var n = 0;
    rows.forEach(function (r) {
      var show = (c === '__all' || r.getAttribute('data-type') === c) &&
                 (!kw || r.getAttribute('data-q').indexOf(kw) > -1);
      r.style.display = show ? '' : 'none';
      if (show) n++;
    });
    if (cnt) cnt.textContent = n + ' of ' + rows.length + ' shown';
    if (empty) empty.style.display = n ? 'none' : 'block';
  }
  if (q) q.addEventListener('input', apply);
  if (cat) cat.addEventListener('change', apply);
  apply();

  /* ---------- 打印 / 复制 ---------- */
  var toast = document.getElementById('toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('on');
    setTimeout(function () { toast.classList.remove('on'); }, 1600);
  }

  function copyText(text, done) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else { fallback(); }
    function fallback() {
      var t = document.createElement('textarea');
      t.value = text;
      t.setAttribute('readonly', '');
      t.style.position = 'fixed';
      t.style.opacity = '0';
      document.body.appendChild(t);
      t.select();
      try { document.execCommand('copy'); done(); } catch (e) { showToast('Copy failed'); }
      document.body.removeChild(t);
    }
  }

  var printBtn = document.getElementById('printBtn');
  if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

  var copyLink = document.getElementById('copyLink');
  if (copyLink) copyLink.addEventListener('click', function () {
    copyText(location.href, function () { showToast('Link copied'); });
  });

  document.querySelectorAll('.copy').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var host = btn.parentNode;
      var text = host.getAttribute('data-copy') || host.textContent.trim();
      copyText(text, function () {
        btn.classList.add('done');
        showToast('Copied: ' + (text.length > 34 ? text.slice(0, 34) + '…' : text));
        setTimeout(function () { btn.classList.remove('done'); }, 1500);
      });
    });
  });
})();