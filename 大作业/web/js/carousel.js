// 增强轮播图 - 支持键盘导航和可访问性
document.addEventListener('DOMContentLoaded', ()=>{
  const slides = document.querySelectorAll('.slide');
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');
  const carousel = document.getElementById('carousel');
  
  if (!slides.length) return;
  
  let idx = 0;
  let autoPlayInterval;
  
  function show(i) {
    slides.forEach((s, si) => {
      s.classList.toggle('active', si === i);
      s.setAttribute('aria-hidden', si !== i);
    });
    
    // 更新ARIA标签
    if (carousel) {
      carousel.setAttribute('aria-live', 'polite');
    }
  }
  
  function nextSlide() {
    idx = (idx + 1) % slides.length;
    show(idx);
  }
  
  function prevSlide() {
    idx = (idx - 1 + slides.length) % slides.length;
    show(idx);
  }
  
  function startAutoPlay() {
    stopAutoPlay();
    autoPlayInterval = setInterval(nextSlide, 5000);
  }
  
  function stopAutoPlay() {
    if (autoPlayInterval) {
      clearInterval(autoPlayInterval);
      autoPlayInterval = null;
    }
  }
  
  // 初始化
  show(idx);
  startAutoPlay();
  
  // 事件监听
  if (prev) {
    prev.addEventListener('click', () => {
      prevSlide();
      startAutoPlay(); // 重新开始自动播放
    });
  }
  
  if (next) {
    next.addEventListener('click', () => {
      nextSlide();
      startAutoPlay(); // 重新开始自动播放
    });
  }
  
  // 键盘导航
  if (carousel) {
    carousel.addEventListener('keydown', (e) => {
      switch(e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          prevSlide();
          startAutoPlay();
          break;
        case 'ArrowRight':
          e.preventDefault();
          nextSlide();
          startAutoPlay();
          break;
        case ' ':
          e.preventDefault();
          stopAutoPlay();
          break;
      }
    });
    
    // 鼠标悬停时暂停自动播放
    carousel.addEventListener('mouseenter', stopAutoPlay);
    carousel.addEventListener('mouseleave', startAutoPlay);
    
    // 使轮播图可聚焦
    carousel.setAttribute('tabindex', '0');
  }
  
  // 触摸支持
  let touchStartX = 0;
  let touchEndX = 0;
  
  if (carousel) {
    carousel.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    });
    
    carousel.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    });
  }
  
  function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
      startAutoPlay();
    }
  }
});