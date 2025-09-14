// 全局脚本：主题、表单验证、登录注册本地存储
document.addEventListener('DOMContentLoaded', ()=>{
  // 隐藏本地服务器提示
  hideServerNotice();
  
  // 初始化主题
  initTheme();
  
  // 性能优化初始化
  initLazyLoading();
  preloadCriticalResources();
  initNetworkStatus();
  
  // 夜间模式切换
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', ()=>{
      toggleTheme();
    });
  }
});

// 隐藏本地服务器提示
function hideServerNotice() {
  // 立即隐藏已存在的提示
  const notices = document.querySelectorAll('div[style*="background: #e3f2fd"], div[style*="background:#e3f2fd"]');
  notices.forEach(notice => {
    if (notice.textContent.includes('检测到您直接打开了HTML文件') || 
        notice.textContent.includes('💡 提示') ||
        notice.textContent.includes('start_server.bat')) {
      notice.style.display = 'none';
    }
  });
  
  // 监听DOM变化，隐藏动态添加的提示
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === 1) { // 元素节点
          if (node.textContent && (
              node.textContent.includes('检测到您直接打开了HTML文件') ||
              node.textContent.includes('💡 提示') ||
              node.textContent.includes('start_server.bat')
            )) {
            node.style.display = 'none';
          }
          // 检查子元素
          const childNotices = node.querySelectorAll('div[style*="background: #e3f2fd"], div[style*="background:#e3f2fd"]');
          childNotices.forEach(notice => {
            if (notice.textContent.includes('检测到您直接打开了HTML文件') || 
                notice.textContent.includes('💡 提示') ||
                notice.textContent.includes('start_server.bat')) {
              notice.style.display = 'none';
            }
          });
        }
      });
    });
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

// 主题管理
function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'night') {
    document.body.classList.add('night');
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) themeBtn.textContent = '日间';
    // 给已存在的图片补上loaded，避免夜间模式下懒加载样式影响可见性
    document.querySelectorAll('img').forEach(img=>{
      if (img.complete) img.classList.add('loaded');
    });
  }
}

function toggleTheme() {
  const isNight = document.body.classList.toggle('night');
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.textContent = isNight ? '日间' : '夜间';
  }
  localStorage.setItem('theme', isNight ? 'night' : 'light');
}

// 表单验证和提交
document.addEventListener('DOMContentLoaded', ()=>{
  // 登录表单
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }

  // 注册表单
  const regForm = document.getElementById('register-form');
  if (regForm) {
    regForm.addEventListener('submit', handleRegister);
  }

  // 联系表单
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContact);
  }
});

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-password').value;
  
  // 表单验证
  if (!validateEmail(email)) {
    showError('请输入有效的邮箱地址');
    return;
  }
  if (!pass || pass.length < 6) {
    showError('密码至少需要6位');
    return;
  }
  
  try {
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    if (users[email] && users[email].password === pass) {
      if (document.getElementById('remember').checked) {
        localStorage.setItem('session', email);
      }
      showSuccess('登录成功，欢迎回来！');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1000);
    } else {
      showError('用户名或密码错误，或用户未注册');
    }
  } catch (error) {
    showError('登录失败，请重试');
    console.error('Login error:', error);
  }
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const p1 = document.getElementById('reg-pass').value;
  const p2 = document.getElementById('reg-pass2').value;
  
  // 表单验证
  if (!name || name.length < 2) {
    showError('姓名至少需要2个字符');
    return;
  }
  if (!validateEmail(email)) {
    showError('请输入有效的邮箱地址');
    return;
  }
  if (!p1 || p1.length < 6) {
    showError('密码至少需要6位');
    return;
  }
  if (p1 !== p2) {
    showError('两次密码不一致');
    return;
  }
  
  try {
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    if (users[email]) {
      showError('该邮箱已被注册');
      return;
    }
    users[email] = {name, password: p1, createdAt: new Date().toISOString()};
    localStorage.setItem('users', JSON.stringify(users));
    showSuccess('注册成功，可用邮箱密码登录');
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1000);
  } catch (error) {
    showError('注册失败，请重试');
    console.error('Register error:', error);
  }
}

function handleContact(e) {
  e.preventDefault();
  const name = document.getElementById('contact-name').value.trim();
  const email = document.getElementById('contact-email').value.trim();
  const msg = document.getElementById('contact-msg').value.trim();
  
  if (!name || !email || !msg) {
    showError('请完整填写信息');
    return;
  }
  if (!validateEmail(email)) {
    showError('请输入有效的邮箱地址');
    return;
  }
  
  try {
    const messages = JSON.parse(localStorage.getItem('messages') || '[]');
    messages.push({
      name, 
      email, 
      msg, 
      date: new Date().toISOString()
    });
    localStorage.setItem('messages', JSON.stringify(messages));
    showSuccess('留言已保存，感谢反馈！');
    e.target.reset();
  } catch (error) {
    showError('提交失败，请重试');
    console.error('Contact error:', error);
  }
}

// 工具函数
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// 性能优化工具
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// 图片懒加载和错误处理
function initLazyLoading() {
  // 绑定单个图片事件
  const bindImg = (img) => {
    if (!img || img.__bound__) return;
    img.__bound__ = true;
    img.addEventListener('load', function() {
      this.classList.add('loaded');
    });
    img.addEventListener('error', function() {
      // 显示备用占位符
      const placeholder = this.nextElementSibling;
      if (placeholder && placeholder.classList.contains('image-placeholder')) {
        this.style.display = 'none';
        placeholder.style.display = 'flex';
      } else {
        // 兜底为本地占位图
        if (!this.__fallback__) {
          this.__fallback__ = true;
          this.src = 'images/placeholder4.svg';
          this.classList.add('loaded');
        } else {
          this.classList.add('error');
          this.alt = '图片加载失败';
        }
      }
    });
  };

  // 初次绑定
  document.querySelectorAll('img').forEach(bindImg);

  // 监听后续新增节点，自动绑定
  const mo = new MutationObserver((mutations) => {
    mutations.forEach(m => {
      m.addedNodes && m.addedNodes.forEach(node => {
        if (node.tagName === 'IMG') bindImg(node);
        else if (node.querySelectorAll) node.querySelectorAll('img').forEach(bindImg);
      });
    });
  });
  mo.observe(document.documentElement, { childList: true, subtree: true });

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            img.classList.remove('lazy');
            observer.unobserve(img);
          }
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  } else {
    // 降级处理：直接加载所有图片
    document.querySelectorAll('img[data-src]').forEach(img => {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    });
  }
}

// 预加载关键资源
function preloadCriticalResources() {
  const criticalImages = [
    'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=1200&h=600&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&h=600&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1200&h=600&fit=crop&crop=center'
  ];
  
  criticalImages.forEach(src => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    document.head.appendChild(link);
  });
}

// 缓存管理
const cache = new Map();

function getCachedData(key) {
  return cache.get(key);
}

function setCachedData(key, data, ttl = 300000) { // 5分钟默认TTL
  cache.set(key, {
    data,
    timestamp: Date.now(),
    ttl
  });
}

function isCacheValid(key) {
  const cached = cache.get(key);
  if (!cached) return false;
  return Date.now() - cached.timestamp < cached.ttl;
}

// 网络状态检测
function initNetworkStatus() {
  function updateNetworkStatus() {
    const isOnline = navigator.onLine;
    const statusEl = document.getElementById('network-status');
    
    if (statusEl) {
      statusEl.textContent = isOnline ? '在线' : '离线';
      statusEl.className = `network-status ${isOnline ? 'online' : 'offline'}`;
    }
    
    if (!isOnline) {
      showError('网络连接已断开，部分功能可能不可用');
    }
  }
  
  window.addEventListener('online', updateNetworkStatus);
  window.addEventListener('offline', updateNetworkStatus);
  updateNetworkStatus();
}

function showError(message) {
  showNotification(message, 'error');
}

function showSuccess(message) {
  showNotification(message, 'success');
}

function showNotification(message, type = 'info') {
  // 移除现有通知
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();
  
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    color: white;
    font-weight: 500;
    z-index: 1000;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    max-width: 300px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  `;
  
  if (type === 'error') {
    notification.style.background = 'linear-gradient(135deg, #ff6b6b, #ee5a52)';
  } else if (type === 'success') {
    notification.style.background = 'linear-gradient(135deg, #51cf66, #40c057)';
  } else {
    notification.style.background = 'linear-gradient(135deg, #339af0, #228be6)';
  }
  
  document.body.appendChild(notification);
  
  // 动画显示
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);
  
  // 自动隐藏
  setTimeout(() => {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// 打字机效果（增强版）
document.addEventListener('DOMContentLoaded', ()=>{
  const tw = document.querySelector('.typewriter');
  if (tw) {
    const full = tw.textContent.trim();
    tw.textContent = '';
    let i = 0;
    const typeInterval = setInterval(() => {
      if (i < full.length) {
        tw.textContent += full[i];
        i++;
      } else {
        clearInterval(typeInterval);
        // 添加光标闪烁效果
        tw.style.borderRight = '2px solid #fff';
        setTimeout(() => {
          tw.style.borderRight = 'none';
        }, 1000);
      }
    }, 80);
  }
});


// --- Favorites rendering on index ---
document.addEventListener('DOMContentLoaded', ()=>{
  renderFavorites();
});

function renderFavorites() {
  const favListEl = document.getElementById('fav-list');
  if (!favListEl) return;
  
  const DESTS = [
    {id:'bali', title:'巴厘岛', img:'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=300&h=200&fit=crop&crop=center'},
    {id:'kyoto', title:'京都', img:'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=300&h=200&fit=crop&crop=center'},
    {id:'iceland', title:'冰岛', img:'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=300&h=200&fit=crop&crop=center'},
    {id:'tokyo', title:'东京', img:'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=300&h=200&fit=crop&crop=center'},
    {id:'maldives', title:'马尔代夫', img:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop&crop=center'},
    {id:'patagonia', title:'巴塔哥尼亚', img:'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=300&h=200&fit=crop&crop=center'},
  ];
  
  try {
    const favs = JSON.parse(localStorage.getItem('favs') || '[]');
    if (favs.length === 0) {
      favListEl.innerHTML = `
        <div style="text-align: center; padding: 2rem; color: #666;">
          <p>暂未收藏目的地</p>
          <p style="font-size: 0.9rem; margin-top: 0.5rem;">去目的地页收藏你喜欢的地方！</p>
          <a href="destinations.html" class="btn primary" style="margin-top: 1rem;">浏览目的地</a>
        </div>
      `;
    } else {
      favListEl.innerHTML = '';
      favs.forEach(id => {
        const dest = DESTS.find(x => x.id === id);
        if (!dest) return;
        
        const art = document.createElement('article');
        art.className = 'card';
        art.style.cssText = 'display: flex; align-items: center; gap: 1rem;';
        art.innerHTML = `
          <img src="${dest.img}" style="width: 120px; height: 80px; object-fit: cover; border-radius: 6px; flex-shrink: 0;">
          <div style="flex: 1;">
            <h4 style="margin: 0 0 0.5rem 0; color: var(--accent);">${dest.title}</h4>
            <button class="btn remove-fav" data-id="${dest.id}" style="background: #dc3545; color: white; border: none; padding: 0.3rem 0.8rem; font-size: 0.8rem;">
              移除收藏
            </button>
          </div>
        `;
        favListEl.appendChild(art);
      });
      
      // 绑定移除事件
      document.querySelectorAll('.remove-fav').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          const id = btn.dataset.id;
          removeFavorite(id);
          showSuccess('已移除收藏');
        });
      });
    }
  } catch (error) {
    console.error('Error rendering favorites:', error);
    favListEl.innerHTML = '<p style="color: #dc3545;">加载收藏失败，请刷新页面重试</p>';
  }
}

function removeFavorite(id) {
  try {
    let favs = JSON.parse(localStorage.getItem('favs') || '[]');
    favs = favs.filter(x => x !== id);
    localStorage.setItem('favs', JSON.stringify(favs));
    renderFavorites(); // 重新渲染
  } catch (error) {
    console.error('Error removing favorite:', error);
    showError('移除收藏失败');
  }
}

// 收藏功能工具函数
function toggleFavorite(id) {
  try {
    let favs = JSON.parse(localStorage.getItem('favs') || '[]');
    const index = favs.indexOf(id);
    if (index > -1) {
      favs.splice(index, 1);
      showSuccess('已移除收藏');
    } else {
      favs.push(id);
      showSuccess('已添加收藏');
    }
    localStorage.setItem('favs', JSON.stringify(favs));
    return index === -1; // 返回是否已收藏
  } catch (error) {
    console.error('Error toggling favorite:', error);
    showError('操作失败，请重试');
    return false;
  }
}

function isFavorite(id) {
  try {
    const favs = JSON.parse(localStorage.getItem('favs') || '[]');
    return favs.includes(id);
  } catch (error) {
    console.error('Error checking favorite:', error);
    return false;
  }
}

// --- Enhanced quiz (game page) ---
document.addEventListener('DOMContentLoaded', ()=>{
  initQuiz();
});

function initQuiz() {
  const quizRoot = document.getElementById('quiz');
  if (!quizRoot) return;
  
  const QUESTIONS = [
    {
      q: '世界上最大的岛屿是哪个？', 
      choices: ['格陵兰', '澳大利亚', '格拉斯哥'], 
      a: 0,
      explanation: '格陵兰是世界上最大的岛屿，面积约216万平方公里。'
    },
    {
      q: '下列哪座城市以樱花著名？', 
      choices: ['京都', '里约热内卢', '开罗'], 
      a: 0,
      explanation: '京都以樱花闻名，每年春天都有美丽的樱花季。'
    },
    {
      q: '哪种现象常在极地出现？', 
      choices: ['极光', '沙尘暴', '季风'], 
      a: 0,
      explanation: '极光是极地地区常见的自然现象，由太阳风与地球磁场相互作用产生。'
    },
    {
      q: '下列哪个国家被称为"千岛之国"？', 
      choices: ['日本', '印度尼西亚', '菲律宾'], 
      a: 1,
      explanation: '印度尼西亚由超过17000个岛屿组成，被称为"千岛之国"。'
    },
    {
      q: '世界上最高的山峰是？', 
      choices: ['珠穆朗玛峰', '乔戈里峰', '洛子峰'], 
      a: 0,
      explanation: '珠穆朗玛峰海拔8848.86米，是世界最高峰。'
    }
  ];
  
  let currentQuestion = 0;
  let score = 0;
  let startTime = Date.now();
  
  function renderQuestion() {
    if (currentQuestion >= QUESTIONS.length) {
      showResults();
      return;
    }
    
    const question = QUESTIONS[currentQuestion];
    const progress = ((currentQuestion + 1) / QUESTIONS.length) * 100;
    
    quizRoot.innerHTML = `
      <div class="quiz-progress" style="margin-bottom: 2rem;">
        <div style="background: #e9ecef; height: 8px; border-radius: 4px; overflow: hidden;">
          <div style="background: linear-gradient(90deg, var(--accent), #4a90e2); height: 100%; width: ${progress}%; transition: width 0.3s ease;"></div>
        </div>
        <p style="text-align: center; margin-top: 0.5rem; color: #666; font-size: 0.9rem;">
          第 ${currentQuestion + 1} 题，共 ${QUESTIONS.length} 题
        </p>
      </div>
      <div class="question-card" style="background: var(--card); padding: 2rem; border-radius: var(--radius); box-shadow: var(--shadow); margin-bottom: 1rem;">
        <h3 style="margin-bottom: 1.5rem; color: var(--accent);">${question.q}</h3>
        <div class="choices" style="display: flex; flex-direction: column; gap: 0.5rem;"></div>
        <div id="feedback" style="margin-top: 1rem; padding: 1rem; border-radius: var(--radius); display: none;"></div>
      </div>
    `;
    
    const choicesEl = quizRoot.querySelector('.choices');
    question.choices.forEach((choice, index) => {
      const btn = document.createElement('button');
      btn.className = 'choice btn';
      btn.textContent = choice;
      btn.style.cssText = `
        padding: 1rem;
        text-align: left;
        border: 2px solid var(--border);
        background: var(--card);
        transition: var(--transition);
      `;
      
      btn.addEventListener('click', () => {
        const isCorrect = index === question.a;
        const feedback = document.getElementById('feedback');
        
        // 禁用所有按钮
        document.querySelectorAll('.choice').forEach(b => {
          b.disabled = true;
          if (b === btn) {
            b.style.background = isCorrect ? '#d4edda' : '#f8d7da';
            b.style.borderColor = isCorrect ? '#c3e6cb' : '#f5c6cb';
          } else if (question.choices.indexOf(b.textContent) === question.a) {
            b.style.background = '#d4edda';
            b.style.borderColor = '#c3e6cb';
          }
        });
        
        if (isCorrect) {
          score++;
          feedback.innerHTML = `
            <div style="color: #155724; background: #d4edda; padding: 1rem; border-radius: var(--radius); border: 1px solid #c3e6cb;">
              <strong>🎉 回答正确！</strong><br>
              <small>${question.explanation}</small>
            </div>
          `;
        } else {
          feedback.innerHTML = `
            <div style="color: #721c24; background: #f8d7da; padding: 1rem; border-radius: var(--radius); border: 1px solid #f5c6cb;">
              <strong>❌ 回答错误</strong><br>
              <small>正确答案：${question.choices[question.a]}</small><br>
              <small>${question.explanation}</small>
            </div>
          `;
        }
        
        feedback.style.display = 'block';
        
        setTimeout(() => {
          currentQuestion++;
          renderQuestion();
        }, 2000);
      });
      
      choicesEl.appendChild(btn);
    });
  }
  
  function showResults() {
    const timeSpent = Math.round((Date.now() - startTime) / 1000);
    const percentage = Math.round((score / QUESTIONS.length) * 100);
    const code = 'TRVL' + Math.random().toString(36).slice(2, 8).toUpperCase();
    
    let message = '';
    if (percentage >= 80) {
      message = '🏆 优秀！你对旅游知识了解得很深入！';
    } else if (percentage >= 60) {
      message = '👍 不错！继续探索更多旅游知识吧！';
    } else {
      message = '💪 加油！多了解一些旅游知识会更有帮助！';
    }
    
    quizRoot.innerHTML = `
      <div class="quiz-results" style="text-align: center; padding: 2rem; background: var(--card); border-radius: var(--radius); box-shadow: var(--shadow);">
        <h2 style="color: var(--accent); margin-bottom: 1rem;">🎯 测验完成！</h2>
        <div style="font-size: 1.2rem; margin-bottom: 1rem;">
          <p><strong>得分：${score}/${QUESTIONS.length}</strong></p>
          <p>正确率：<strong>${percentage}%</strong></p>
          <p>用时：<strong>${timeSpent}秒</strong></p>
        </div>
        <p style="margin-bottom: 1.5rem; color: #666;">${message}</p>
        <div style="background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 1rem; border-radius: var(--radius); margin: 1rem 0;">
          <p style="margin: 0; font-weight: 600;">🎁 奖励兑换码</p>
          <p style="margin: 0.5rem 0 0 0; font-size: 1.5rem; font-family: monospace;">${code}</p>
        </div>
        <div style="margin-top: 1.5rem; display: flex; gap: 1rem; justify-content: center;">
          <button id="retry-quiz" class="btn">重新测验</button>
          <button id="to-home" class="btn primary">返回首页</button>
        </div>
      </div>
    `;
    
    // 保存结果
    try {
      const histories = JSON.parse(localStorage.getItem('quizHistory') || '[]');
      histories.push({
        date: new Date().toISOString(),
        score,
        total: QUESTIONS.length,
        percentage,
        timeSpent,
        code
      });
      localStorage.setItem('quizHistory', JSON.stringify(histories));
    } catch (error) {
      console.error('Error saving quiz history:', error);
    }
    
    // 绑定按钮事件
    document.getElementById('retry-quiz').addEventListener('click', () => {
      currentQuestion = 0;
      score = 0;
      startTime = Date.now();
      renderQuestion();
    });
    
    document.getElementById('to-home').addEventListener('click', () => {
      window.location.href = 'index.html';
    });
  }
  
  renderQuestion();
}
