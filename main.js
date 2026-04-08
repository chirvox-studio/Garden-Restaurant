function toggleMenu(){
  document.getElementById('navLinks').classList.toggle('show');
}

function showTab(btn,id){
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.menu-grid').forEach(g=>g.style.display='none');
  document.getElementById(id).style.display='grid';
}