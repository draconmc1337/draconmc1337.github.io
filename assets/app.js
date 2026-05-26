const menuBtn = document.getElementById('menuBtn');
const mainNav = document.getElementById('mainNav');
if (menuBtn && mainNav) menuBtn.onclick = () => mainNav.classList.toggle('show');

async function loadJson(path){
  const res = await fetch(path);
  if(!res.ok) throw new Error('load failed');
  return res.json();
}

async function renderNewsPreview(){
  const box = document.getElementById('newsPreview');
  if(!box) return;
  try{
    const data = await loadJson('data/news.json');
    const top = data.slice(0,3).map(n => `<div><strong>${n.title}</strong><br><small>${n.date}</small></div>`).join('<hr>');
    box.innerHTML = top || 'No news yet.';
  }catch{ box.textContent = 'Cannot load news.'; }
}

async function renderList(targetId, path){
  const root = document.getElementById(targetId);
  if(!root) return;
  try{
    const data = await loadJson(path);
    root.innerHTML = data.map(p => `<article class="post"><h3>${p.title}</h3><time>${p.date}</time><p>${p.excerpt}</p><a href="${p.url}">Read more</a></article>`).join('');
  } catch { root.textContent = 'Cannot load content.'; }
}

renderNewsPreview();
renderList('newsList','data/news.json');
renderList('blogList','data/blogs.json');
