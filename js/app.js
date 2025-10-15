// 🌟 app.js — оживляем сайт красиво и без перебора

// Плавное появление при скролле
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.hidden').forEach(el => observer.observe(el));


// Эффект "печати" для заголовков
function typeEffect(el, speed = 50) {
  const text = el.textContent.trim();
  el.textContent = '';
  let i = 0;

  const type = () => {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  };
  type();
}

window.addEventListener('load', () => {
  document.querySelectorAll('.typing').forEach(el => typeEffect(el));
  document.body.classList.add('loaded');
});


// Мягкий параллакс (еле заметное движение фона)
let mouseX = 0, mouseY = 0;
document.addEventListener('mousemove', e => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 4;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 4;
  document.body.style.backgroundPosition = `${50 - mouseX}% ${50 - mouseY}%`;
});


// Анимация при наведении на кнопки и ссылки
document.querySelectorAll('button, a').forEach(el => {
  el.addEventListener('mouseenter', () => {
    el.style.transform = 'scale(1.05)';
    el.style.boxShadow = '0 5px 20px rgba(77,168,255,0.3)';
    el.style.transition = 'all 0.25s ease';
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = 'scale(1)';
    el.style.boxShadow = 'none';
  });
});


// Плавная прокрутка к разделам (если есть меню-якоря)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 40,
        behavior: 'smooth'
      });
    }
  });
});


// Маленький эффект "волн" при клике на кнопку
document.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', e => {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    ripple.style.left = `${e.offsetX}px`;
    ripple.style.top = `${e.offsetY}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

