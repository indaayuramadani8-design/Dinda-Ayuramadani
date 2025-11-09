function showPage(id) {
  const sections = document.querySelectorAll('section');
  sections.forEach(sec => {
    sec.classList.remove('active');
    sec.classList.add('inactive');
  });

  const target = document.getElementById(id);
  target.classList.remove('inactive');
  target.classList.add('active');
}

// Efek animasi zoom saat hover gambar di halaman pencapaian
document.querySelectorAll('#pencapaian img').forEach(img => {
  img.style.width = '100%';
  img.style.maxWidth = '220px';
  img.style.borderRadius = '12px';
  img.style.boxShadow = '0 4px 10px rgba(0,0,0,0.3)';
  img.style.transition = 'transform 0.3s';
  img.addEventListener('mouseenter', () => img.style.transform = 'scale(1.08)');
  img.addEventListener('mouseleave', () => img.style.transform = 'scale(1)');
});
