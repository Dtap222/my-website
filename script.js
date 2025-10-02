// ---------- Preloader & Initial UI ----------
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  const text = preloader.querySelector('h2');
  if (text) text.style.opacity = '1';

  setTimeout(() => {
    preloader.classList.add('fade-out');
    setTimeout(() => preloader?.remove(), 500);
  }, 1800);

  document.getElementById('year').textContent = new Date().getFullYear();
});



const navLinks = [
  { text: 'Home', href: '#home' },
  { text: 'Projects', href: '#projects' },
  { text: 'News', href: '#news' },
  { text: 'Mentors', href: '#mentors' },
  { text: 'Submit Idea', href: '#submit' },
  { text: 'Contact', href: '#contact' }
];

document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('mainNav');
  navLinks.forEach(link => {
    const a = document.createElement('a');
    a.textContent = link.text;
    a.href = link.href;
    nav.appendChild(a);
  });
});















const style = document.createElement('style');
style.innerHTML = '#preloader.fade-out{opacity:0; transition:opacity .4s ease; pointer-events:none}';
document.head.appendChild(style);

// ---------- Back to Top ----------
const backBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
});
backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ---------- Sample Data ----------
let projects = [
  { id: 'p1', title: 'Smart Irrigation System', category: 'agri', desc: 'Soil-moisture driven drip irrigation to conserve water.', img: 'https://picsum.photos/seed/p1/600/400', likes: 0 },
  { id: 'p2', title: 'Campus Safety App', category: 'tech', desc: 'Mobile app to report incidents anonymously.', img: 'https://picsum.photos/seed/p2/600/400', likes: 0 },
  { id: 'p3', title: 'Solar Cold Storage', category: 'env', desc: 'Solar-powered cold room for perishables.', img: 'https://picsum.photos/seed/p3/600/400', likes: 0 },
  { id: 'p4', title: 'Health Chatbot', category: 'health', desc: 'Chatbot for triaging common ailments and referrals.', img: 'https://picsum.photos/seed/p4/600/400', likes: 0 },
  { id: 'p5', title: 'EdTech Quiz Builder', category: 'edu', desc: 'Teachers can build adaptive quizzes and track progress.', img: 'https://picsum.photos/seed/p5/600/400', likes: 0 }
];

const sampleNews = [
  { id:'n1', title:'Hackathon 2025 Winners Announced', img:'https://picsum.photos/seed/n1/800/450', excerpt:'Students presented innovative solutions to real-world problems.' },
  { id:'n2', title:'Innovation Week: Workshops & Talks', img:'https://picsum.photos/seed/n2/800/450', excerpt:'A week-long program of mentorship and capacity-building.'},
  { id:'n3', title:'Industry Partners Visit Campus', img:'https://picsum.photos/seed/n3/800/450', excerpt:'Local industry partners met student teams for collaboration.'}
];

const sampleMentors = [
  { name:'Dr. Rodgers Makolija', role:'Lecturer - Computer Science', bio:'AI & software engineering. Mentor for campus safety app.', email:'a.banda@mubas.ac.mw', img:'https://picsum.photos/seed/m1/300/300' },
  { name:'Prof. Edius Kondowe', role:'Lecturer - Agriculture', bio:'Sustainable farming systems and irrigation.', email:'j.mwale@mubas.ac.mw', img:'https://picsum.photos/seed/m2/300/300' },
  { name:'Dr. Steve Mkunika', role:'Lecturer - Public Health', bio:'Community health & digital health innovation.', email:'e.phiri@mubas.ac.mw', img:'https://picsum.photos/seed/m3/300/300' }
];

// ---------- Utility ----------
function escapeHtml(s){ return (s+'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function categoryLabel(key){
  const map = { tech:'Technology', agri:'Agriculture', health:'Health', edu:'Education', env:'Environment' };
  return map[key] || 'Other';
}

// ---------- Render Projects ----------
const projectsGrid = document.getElementById('projectsGrid');

function renderProjects(list) {
  projectsGrid.innerHTML = '';
  if (!list.length) {
    projectsGrid.innerHTML = `<div class="card"><p>No projects found.</p></div>`;
    return;
  }

  list.forEach(p => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.img}" alt="${escapeHtml(p.title)}">
      <h3>${escapeHtml(p.title)}</h3>
      <p>${escapeHtml(p.desc)}</p>
      <div class="project-actions">
        <small style="color:var(--muted)">Category: ${categoryLabel(p.category)}</small>
        <div>
          <button class="like-btn" data-id="${p.id}" aria-pressed="false">👍 <span class="like-count">${p.likes||0}</span></button>
        </div>
      </div>
    `;
    projectsGrid.appendChild(card);
  });

  document.querySelectorAll('.like-btn').forEach(btn => {
    const id = btn.getAttribute('data-id');
    btn.addEventListener('click', () => toggleLike(id, btn));
  });
}

// ---------- Like / Vote ----------
function toggleLike(id, btn) {
  const idx = projects.findIndex(p => p.id === id);
  if (idx === -1) return;

  const already = btn.classList.contains('liked');
  if (already) {
    projects[idx].likes = Math.max(0, (projects[idx].likes || 0) - 1);
    btn.classList.remove('liked');
    btn.setAttribute('aria-pressed','false');
  } else {
    projects[idx].likes = (projects[idx].likes || 0) + 1;
    btn.classList.add('liked');
    btn.setAttribute('aria-pressed','true');
  }

  btn.querySelector('.like-count').textContent = projects[idx].likes;
}

// ---------- Filtering & Search ----------
const categorySelect = document.getElementById('categorySelect');
const projectSearch = document.getElementById('projectSearch');

function applyFilters() {
  const category = categorySelect.value;
  const query = (projectSearch.value || '').trim().toLowerCase();
  let filtered = projects;

  if (category && category !== 'all') filtered = filtered.filter(p => p.category === category);
  if (query) filtered = filtered.filter(p => (p.title + ' ' + p.desc).toLowerCase().includes(query));

  renderProjects(filtered);
}

categorySelect.addEventListener('change', applyFilters);
projectSearch.addEventListener('input', () => setTimeout(applyFilters, 150));

// ---------- Initialize Projects, News, Mentors ----------
document.addEventListener('DOMContentLoaded', () => {
  renderProjects(projects);
  populateNews();
  populateMentors();
});

// ---------- Idea Submission ----------
const ideaForm = document.getElementById('ideaForm');
const ideaImage = document.getElementById('ideaImage');
const imagePreview = document.getElementById('imagePreview');
const formMessage = document.getElementById('formMessage');

ideaImage.addEventListener('change', e => {
  const f = e.target.files[0];
  if (!f) { imagePreview.hidden = true; return; }
  imagePreview.src = URL.createObjectURL(f);
  imagePreview.hidden = false;
});

ideaForm.addEventListener('submit', e => {
  e.preventDefault();

  const title = document.getElementById('ideaTitle').value.trim();
  const category = document.getElementById('ideaCategory').value;
  const desc = document.getElementById('ideaDescription').value.trim();
  const email = document.getElementById('contactEmail').value.trim();

  if (!title || title.length < 3) return showFormMessage('Please enter a valid project title (3+ characters).');
  if (!category) return showFormMessage('Please select a category.');
  if (!desc || desc.length < 10) return showFormMessage('Please provide a short description (10+ characters).');
  if (!/^\S+@\S+\.\S+$/.test(email)) return showFormMessage('Please enter a valid email address.');

  const id = 'p' + Date.now();
  let imgSrc = 'https://picsum.photos/seed/' + id + '/600/400';
  const file = ideaImage.files?.[0];

  if (file) {
    const reader = new FileReader();
    reader.onload = ev => {
      projects.unshift({ id, title, category, desc, img: ev.target.result, likes: 0 });
      ideaForm.reset();
      imagePreview.hidden = true;
      showFormMessage('Idea submitted successfully!', true);
      applyFilters();
    };
    reader.readAsDataURL(file);
  } else {
    projects.unshift({ id, title, category, desc, img: imgSrc, likes: 0 });
    ideaForm.reset();
    imagePreview.hidden = true;
    showFormMessage('Idea submitted successfully!', true);
    applyFilters();
  }
});

function showFormMessage(msg, success=false) {
  formMessage.textContent = msg;
  formMessage.style.color = success ? 'green' : 'crimson';
}

// ---------- Contact Form ----------
const contactForm = document.getElementById('contactForm');
const contactMsg = document.getElementById('contactMessage');

contactForm.addEventListener('submit', e => {
  e.preventDefault();

  const name = document.getElementById('orgName').value.trim();
  const email = document.getElementById('orgEmail').value.trim();
  const message = document.getElementById('orgMessage').value.trim();

  if (!name || name.length < 2) { showContactMessage('Please enter your name (2+ chars)'); return; }
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) { showContactMessage('Please enter a valid email'); return; }
  if (!message || message.length < 5) { showContactMessage('Please enter a valid message (5+ chars)'); return; }

  contactForm.reset();
  showContactMessage('Message sent successfully! We will reach out shortly.', true);
});

function showContactMessage(msg, success=false){
  contactMsg.textContent = msg;
  contactMsg.style.color = success ? 'green' : 'crimson';
}

// ---------- News Carousel ----------
const carouselSlides = document.getElementById('carouselSlides');
let currentSlide = 0;

function populateNews(){
  carouselSlides.innerHTML = '';
  sampleNews.forEach(n => {
    const slide = document.createElement('div');
    slide.className = 'slide';
    slide.innerHTML = `
      <img src="${n.img}" alt="${escapeHtml(n.title)}">
      <div>
        <h3>${escapeHtml(n.title)}</h3>
        <p>${escapeHtml(n.excerpt)}</p>
      </div>
    `;
    carouselSlides.appendChild(slide);
  });

  document.getElementById('prevSlide').addEventListener('click', ()=> moveSlide(-1));
  document.getElementById('nextSlide').addEventListener('click', ()=> moveSlide(1));

  startAutoSlide();
  updateCarousel();
}

function moveSlide(delta){ currentSlide = (currentSlide + delta + sampleNews.length) % sampleNews.length; updateCarousel(); }
function updateCarousel(){ carouselSlides.style.transform = `translateX(-${currentSlide * 100}%)`; }

let autoSlideTimer = null;
function startAutoSlide(){ autoSlideTimer = setInterval(()=> moveSlide(1), 6000); }

const carousel = document.getElementById('newsCarousel');
if(carousel){
  carousel.addEventListener('mouseenter', ()=> clearInterval(autoSlideTimer));
  carousel.addEventListener('mouseleave', ()=> startAutoSlide());
}

// ---------- Mentors ----------
function populateMentors(){
  const container = document.getElementById('mentorsGrid');
  container.innerHTML = '';
  sampleMentors.forEach(m => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${m.img}" alt="${escapeHtml(m.name)}">
      <h3>${escapeHtml(m.name)}</h3>
      <small style="color:var(--muted)">${escapeHtml(m.role)}</small>
      <p>${escapeHtml(m.bio)}</p>
      <a class="btn" href="mailto:${m.email}">Contact</a>
    `;
    container.appendChild(card);
  });
}
