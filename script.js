// Smart Placement / Internship Tracker - script.js
const STORAGE_KEY = 'applications_v1';

// Elements
const form = document.getElementById('appForm');
const listContainer = document.getElementById('listContainer');
const totalEl = document.getElementById('total');
const interviewsEl = document.getElementById('interviews');
const offersEl = document.getElementById('offers');
const rejectionsEl = document.getElementById('rejections');
const clearAllBtn = document.getElementById('clearAll');

let applications = [];

function loadApplications(){
  const raw = localStorage.getItem(STORAGE_KEY);
  if(raw){
    try{ applications = JSON.parse(raw) }catch(e){ applications = [] }
  } else {
    // initial dummy data
    applications = [
      {id:Date.now()+1,company:'Acme Corp',role:'Frontend Intern',stage:'Applied',result:'Pending',appliedDate:'2026-01-15'},
      {id:Date.now()+2,company:'ByteSoft',role:'Software Intern',stage:'Interview',result:'Pending',appliedDate:'2026-01-20'},
      {id:Date.now()+3,company:'CloudNova',role:'Backend Intern',stage:'Offer',result:'Cleared',appliedDate:'2026-01-28'}
    ];
    saveApplications();
  }
}

function saveApplications(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
}

function formatDate(d){
  if(!d) return '';
  const date = new Date(d);
  if(isNaN(date)) return d;
  return date.toLocaleDateString();
}

function renderSummary(){
  const total = applications.length;
  const interviews = applications.filter(a => a.stage === 'Interview').length;
  const offers = applications.filter(a => a.stage === 'Offer' || a.result === 'Cleared').length;
  const rejections = applications.filter(a => a.result === 'Rejected' || a.stage === 'Rejected').length;

  totalEl.textContent = total;
  interviewsEl.textContent = interviews;
  offersEl.textContent = offers;
  rejectionsEl.textContent = rejections;
}

function makeCard(app){
  const card = document.createElement('div');
  card.className = 'card';

  const meta = document.createElement('div');
  meta.className = 'meta';

  const company = document.createElement('div');
  company.className = 'company';
  company.textContent = app.company;

  const role = document.createElement('div');
  role.className = 'role small';
  role.textContent = app.role;

  const details = document.createElement('div');
  details.className = 'small';
  const stagePill = document.createElement('span');
  stagePill.className = 'pill';
  stagePill.textContent = app.stage;

  const resultSpan = document.createElement('span');
  resultSpan.className = 'small';
  resultSpan.style.marginLeft = '8px';
  resultSpan.textContent = `Result: ${app.result}`;

  const date = document.createElement('div');
  date.className = 'small';
  date.textContent = `Applied: ${formatDate(app.appliedDate)}`;

  meta.appendChild(company);
  meta.appendChild(role);
  meta.appendChild(details);
  details.appendChild(stagePill);
  details.appendChild(resultSpan);
  meta.appendChild(date);

  const actions = document.createElement('div');
  actions.className = 'actions';

  const del = document.createElement('button');
  del.textContent = 'Delete';
  del.style.background = 'transparent';
  del.style.color = 'var(--danger)';
  del.style.border = '1px solid rgba(224,75,75,0.12)';
  del.addEventListener('click', () => deleteApplication(app.id));

  actions.appendChild(del);

  card.appendChild(meta);
  card.appendChild(actions);
  return card;
}

function renderList(){
  // clear
  while(listContainer.firstChild) listContainer.removeChild(listContainer.firstChild);

  if(applications.length === 0){
    const empty = document.createElement('div');
    empty.className = 'card';
    empty.textContent = 'No applications yet.';
    listContainer.appendChild(empty);
    return;
  }

  // create cards
  applications.slice().reverse().forEach(app => {
    const card = makeCard(app);
    listContainer.appendChild(card);
  });
}

function addApplication(obj){
  applications.push(obj);
  saveApplications();
  renderList();
  renderSummary();
}

function deleteApplication(id){
  applications = applications.filter(a => a.id !== id);
  saveApplications();
  renderList();
  renderSummary();
}

// form handling
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const company = document.getElementById('company').value.trim();
  const role = document.getElementById('role').value.trim();
  const stage = document.getElementById('stage').value;
  const result = document.getElementById('result').value;
  const appliedDate = document.getElementById('appliedDate').value;

  if(!company || !role || !appliedDate){
    alert('Please fill required fields');
    return;
  }

  const app = {id: Date.now(), company, role, stage, result, appliedDate};
  addApplication(app);
  form.reset();
});

clearAllBtn.addEventListener('click', () => {
  if(!confirm('Clear all applications? This cannot be undone.')) return;
  applications = [];
  saveApplications();
  renderList();
  renderSummary();
});

// init
loadApplications();
renderList();
renderSummary();
