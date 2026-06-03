/* ─────────────────────────────────────────────────────────────
   portfolio.js  — Form validation, DOM updates, view toggle
   Denis Tiparu Mario Mihai · Web Design 2025-2026
───────────────────────────────────────────────────────────── */
'use strict';

/* ── Field definitions ──────────────────────────────────────── */
var FIELDS = [
  { id: 'proj-name',     required: true,  type: 'text',   label: 'Project Name',     min: 2, max: 100 },
  { id: 'proj-url',      required: true,  type: 'url',    label: 'Project URL' },
  { id: 'proj-date',     required: true,  type: 'text',   label: 'Completion Date' },
  { id: 'proj-category', required: true,  type: 'select', label: 'Category' },
  { id: 'proj-desc',     required: true,  type: 'text',   label: 'Description',      min: 10, max: 500 },
  { id: 'proj-tech',     required: true,  type: 'text',   label: 'Technologies',     min: 2 },
  { id: 'proj-img',      required: false, type: 'url',    label: 'Image URL' }
];

/* ── DOM refs ────────────────────────────────────────────────── */
var form         = document.getElementById('portfolio-form');
var tbody        = document.getElementById('projects-tbody');
var cardGrid     = document.getElementById('card-grid');
var viewToggle   = document.getElementById('view-toggle');
var tableView    = document.getElementById('table-view');
var cardView     = document.getElementById('card-view');
var emptyMsg     = document.getElementById('table-empty-msg');
var successBox   = document.getElementById('submit-success');
var countBadge   = document.getElementById('proj-count');
var btnTable     = document.getElementById('btn-view-table');
var btnCards     = document.getElementById('btn-view-cards');
var descCounter  = document.getElementById('desc-counter');
var projCount    = 0;

/* ── URL validation helper ──────────────────────────────────── */
function isValidURL(value) {
  try {
    var u = new URL(value);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch (_) {
    return false;
  }
}

/* ── Show / clear single field error ────────────────────────── */
function showError(id, msg) {
  var el  = document.getElementById(id);
  var err = document.getElementById(id + '-error');
  var grp = el.closest('.form-group');
  if (!el || !err || !grp) return;
  err.textContent = msg;
  el.setAttribute('aria-invalid', 'true');
  grp.classList.add('has-error');
  grp.classList.remove('is-valid');
}

function clearError(id) {
  var el  = document.getElementById(id);
  var err = document.getElementById(id + '-error');
  var grp = el.closest('.form-group');
  if (!el || !err || !grp) return;
  err.textContent = '';
  el.setAttribute('aria-invalid', 'false');
  grp.classList.remove('has-error');
  grp.classList.add('is-valid');
}

/* ── Validate a single field ─────────────────────────────────── */
function validateField(field) {
  var el    = document.getElementById(field.id);
  if (!el) return true;
  var value = el.value.trim();

  /* Required check */
  if (field.required && !value) {
    showError(field.id, field.label + ' is required.');
    return false;
  }

  /* Optional + empty = OK */
  if (!field.required && !value) {
    clearError(field.id);
    return true;
  }

  /* URL format check */
  if (field.type === 'url' && value && !isValidURL(value)) {
    showError(field.id, 'Enter a valid URL starting with http:// or https://');
    return false;
  }

  /* Min length */
  if (field.min && value.length < field.min) {
    showError(field.id, field.label + ' must be at least ' + field.min + ' characters.');
    return false;
  }

  /* Max length */
  if (field.max && value.length > field.max) {
    showError(field.id, field.label + ' must not exceed ' + field.max + ' characters.');
    return false;
  }

  clearError(field.id);
  return true;
}

/* ── Validate all fields ──────────────────────────────────────── */
function validateAll() {
  var ok = true;
  FIELDS.forEach(function (f) {
    if (!validateField(f)) ok = false;
  });
  return ok;
}

/* ── Attach live validation (blur + re-validate on input after error) ── */
FIELDS.forEach(function (f) {
  var el = document.getElementById(f.id);
  if (!el) return;
  el.addEventListener('blur', function () { validateField(f); });
  el.addEventListener('input', function () {
    if (el.getAttribute('aria-invalid') === 'true') validateField(f);
  });
});

/* ── Character counter for description ───────────────────────── */
if (descCounter) {
  var descEl = document.getElementById('proj-desc');
  if (descEl) {
    descEl.addEventListener('input', function () {
      var len = descEl.value.length;
      descCounter.textContent = len;
      if (len > 450) {
        descCounter.classList.add('char-warn');
      } else {
        descCounter.classList.remove('char-warn');
      }
    });
  }
}

/* ── Date formatter ──────────────────────────────────────────── */
function formatDate(str) {
  if (!str) return '—';
  var d = new Date(str + 'T00:00:00');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

/* ── Build tech tag spans from comma-separated string ────────── */
function buildTechTags(techStr, containerClass) {
  var frag = document.createDocumentFragment();
  var wrapper = document.createElement('div');
  wrapper.className = containerClass || 'pf-card-tags';
  techStr.split(',').forEach(function (t) {
    var s = t.trim();
    if (!s) return;
    var span = document.createElement('span');
    span.className = 'tech-tag';
    span.textContent = s;
    wrapper.appendChild(span);
  });
  frag.appendChild(wrapper);
  return frag;
}

/* ── Helper: create a simple <td> ────────────────────────────── */
function makeCell(text) {
  var td = document.createElement('td');
  td.textContent = text;
  return td;
}

/* ── Add a row to the table ──────────────────────────────────── */
function addTableRow(data) {
  var tr = document.createElement('tr');

  /* Preview thumbnail */
  var imgEl       = document.createElement('img');
  imgEl.src       = data.img || 'https://placehold.co/72x52/0d1b2a/ffffff?text=PRJ';
  imgEl.alt       = data.name + ' project thumbnail';
  imgEl.className = 'proj-thumb';
  imgEl.loading   = 'lazy';
  imgEl.width     = 72;
  imgEl.height    = 52;
  var tdImg = document.createElement('td');
  tdImg.appendChild(imgEl);
  tr.appendChild(tdImg);

  /* Name */
  tr.appendChild(makeCell(data.name));

  /* Description */
  var tdDesc       = document.createElement('td');
  tdDesc.className = 'desc-cell';
  tdDesc.textContent = data.desc;
  tr.appendChild(tdDesc);

  /* URL */
  var link = document.createElement('a');
  link.href    = data.url;
  link.target  = '_blank';
  link.rel     = 'noopener noreferrer';
  link.textContent = 'Visit ↗';
  link.setAttribute('aria-label', 'Visit ' + data.name + ' (opens in new tab)');
  var tdUrl = document.createElement('td');
  tdUrl.appendChild(link);
  tr.appendChild(tdUrl);

  /* Technologies */
  var tdTech = document.createElement('td');
  data.tech.split(',').forEach(function (t) {
    var s = t.trim();
    if (!s) return;
    var span       = document.createElement('span');
    span.className = 'tech-tag';
    span.textContent = s;
    tdTech.appendChild(span);
  });
  tr.appendChild(tdTech);

  /* Category */
  tr.appendChild(makeCell(data.category));

  /* Date */
  tr.appendChild(makeCell(formatDate(data.date)));

  /* Newest at top */
  tbody.prepend(tr);
}

/* ── Add a card to the card grid ─────────────────────────────── */
function addCard(data) {
  var card       = document.createElement('article');
  card.className = 'pf-card';

  /* Image */
  var img       = document.createElement('img');
  var imgSrc    = data.img || 'https://placehold.co/320x140/0d1b2a/ffffff?text=' +
                  encodeURIComponent(data.name.substring(0, 12));
  img.src       = imgSrc;
  img.alt       = data.name + ' project preview';
  img.className = 'pf-card-img';
  img.loading   = 'lazy';
  img.width     = 320;
  img.height    = 140;
  card.appendChild(img);

  /* Body */
  var body       = document.createElement('div');
  body.className = 'pf-card-body';

  var h4 = document.createElement('h4');
  h4.textContent = data.name;
  body.appendChild(h4);

  var p = document.createElement('p');
  p.textContent = data.desc;
  body.appendChild(p);

  /* Tech tags */
  var tagsDiv       = document.createElement('div');
  tagsDiv.className = 'pf-card-tags';
  data.tech.split(',').forEach(function (t) {
    var s = t.trim();
    if (!s) return;
    var span       = document.createElement('span');
    span.className = 'tech-tag';
    span.textContent = s;
    tagsDiv.appendChild(span);
  });
  body.appendChild(tagsDiv);
  card.appendChild(body);

  /* Footer */
  var footer       = document.createElement('div');
  footer.className = 'pf-card-footer';

  var dateSpan       = document.createElement('span');
  dateSpan.className = 'pf-card-date';
  dateSpan.textContent = formatDate(data.date);
  footer.appendChild(dateSpan);

  var visitLink = document.createElement('a');
  visitLink.href    = data.url;
  visitLink.target  = '_blank';
  visitLink.rel     = 'noopener noreferrer';
  visitLink.className = 'pf-card-link';
  visitLink.textContent = 'Visit →';
  visitLink.setAttribute('aria-label', 'Visit ' + data.name + ' (opens in new tab)');
  footer.appendChild(visitLink);

  card.appendChild(footer);

  /* Newest at top */
  cardGrid.prepend(card);
}

/* ── Update the project count badge ─────────────────────────── */
function updateCount() {
  projCount++;
  countBadge.textContent = projCount;
  countBadge.hidden = false;
}

/* ── Show / auto-hide the success toast ─────────────────────── */
var successTimer;
function showSuccess() {
  successBox.hidden = false;
  clearTimeout(successTimer);
  successTimer = setTimeout(function () { successBox.hidden = true; }, 3000);
}

/* ── Reset validation state on all fields ────────────────────── */
function resetValidationState() {
  FIELDS.forEach(function (f) {
    var el  = document.getElementById(f.id);
    var grp = el && el.closest('.form-group');
    var err = document.getElementById(f.id + '-error');
    if (el) el.removeAttribute('aria-invalid');
    if (grp) grp.classList.remove('has-error', 'is-valid');
    if (err) err.textContent = '';
  });
  if (descCounter) descCounter.textContent = '0';
}

/* ── Form submit handler ─────────────────────────────────────── */
form.addEventListener('submit', function (e) {
  e.preventDefault();

  if (!validateAll()) {
    /* Focus the first invalid field */
    var firstBad = form.querySelector('[aria-invalid="true"]');
    if (firstBad) firstBad.focus();
    return;
  }

  var data = {
    name:     document.getElementById('proj-name').value.trim(),
    url:      document.getElementById('proj-url').value.trim(),
    date:     document.getElementById('proj-date').value,
    category: document.getElementById('proj-category').value,
    desc:     document.getElementById('proj-desc').value.trim(),
    tech:     document.getElementById('proj-tech').value.trim(),
    img:      document.getElementById('proj-img').value.trim()
  };

  addTableRow(data);
  addCard(data);
  updateCount();

  /* Reveal the display section for the first project */
  if (projCount === 1) {
    emptyMsg.hidden  = true;
    viewToggle.hidden = false;
    tableView.hidden  = false; /* default: table view */
  }

  showSuccess();

  /* Reset form then clear validation visuals */
  form.reset();
  resetValidationState();
});

/* ── Reset button ────────────────────────────────────────────── */
document.getElementById('form-reset').addEventListener('click', function () {
  resetValidationState();
});

/* ── View toggle buttons ─────────────────────────────────────── */
btnTable.addEventListener('click', function () {
  tableView.hidden = false;
  cardView.hidden  = true;
  btnTable.classList.add('active');
  btnCards.classList.remove('active');
  btnTable.setAttribute('aria-pressed', 'true');
  btnCards.setAttribute('aria-pressed', 'false');
});

btnCards.addEventListener('click', function () {
  cardView.hidden  = false;
  tableView.hidden = true;
  btnCards.classList.add('active');
  btnTable.classList.remove('active');
  btnCards.setAttribute('aria-pressed', 'true');
  btnTable.setAttribute('aria-pressed', 'false');
});
