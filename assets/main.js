/* ════════════════════════════════
   NAVBAR — scroll effect
════════════════════════════════ */
(function () {
  var nav = document.getElementById('navbar');
  if (!nav) return;
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 20); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ════════════════════════════════
   ACTIVE NAV LINK
════════════════════════════════ */
(function () {
  var path = window.location.pathname.replace(/\/+$/, '') || '/';
  document.querySelectorAll('.nav-links a, #mobileMenu a').forEach(function (a) {
    var href = (a.getAttribute('href') || '').split('#')[0].replace(/\/+$/, '');
    if (!href || href === '/') return;
    if (path === href || path === href + '.html') a.classList.add('nav-active');
  });
})();

/* ════════════════════════════════
   MOBILE MENU
════════════════════════════════ */
var _menuOpen = false;

function toggleMobileMenu() {
  _menuOpen = !_menuOpen;
  var menu = document.getElementById('mobileMenu');
  var btn  = document.getElementById('navHamburger');
  if (menu) menu.classList.toggle('open', _menuOpen);
  if (btn)  { btn.classList.toggle('open', _menuOpen); btn.setAttribute('aria-expanded', String(_menuOpen)); }
}

function closeMobileMenu() {
  _menuOpen = false;
  var menu = document.getElementById('mobileMenu');
  var btn  = document.getElementById('navHamburger');
  if (menu) menu.classList.remove('open');
  if (btn)  { btn.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
}

document.addEventListener('click', function (e) {
  if (!_menuOpen) return;
  var nav  = document.getElementById('navbar');
  var menu = document.getElementById('mobileMenu');
  if (nav && menu && !nav.contains(e.target) && !menu.contains(e.target)) closeMobileMenu();
});

/* ════════════════════════════════
   HERO PARTICLES (only if #heroCanvas exists)
════════════════════════════════ */
(function () {
  var canvas = document.getElementById('heroCanvas');
  if (!canvas) return;

  var ctx = canvas.getContext('2d');
  var W, H;
  var touch = { x: -9999, y: -9999 };
  var isMob = function () { return window.innerWidth < 768; };
  var COUNT = function () { return isMob() ? 40 : 75; };
  var DIST  = function () { return isMob() ? 95 : 125; };
  var particles = [], animId;

  function resize() {
    var hero = document.getElementById('hero');
    W = canvas.width  = hero ? hero.offsetWidth  : window.innerWidth;
    H = canvas.height = hero ? hero.offsetHeight : window.innerHeight;
  }

  function Particle() {
    this.x  = Math.random() * W;
    this.y  = Math.random() * H;
    this.vx = (Math.random() - 0.5) * 0.32;
    this.vy = (Math.random() - 0.5) * 0.32;
    this.r  = Math.random() * 1.4 + 0.4;
    this.isCyan = Math.random() > 0.55;
  }
  Particle.prototype.update = function () {
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > W) this.vx *= -1;
    if (this.y < 0 || this.y > H) this.vy *= -1;
    var dx = this.x - touch.x, dy = this.y - touch.y, d = Math.hypot(dx, dy);
    if (d < 65 && d > 0) { this.x += dx / d * 1.1; this.y += dy / d * 1.1; }
  };
  Particle.prototype.draw = function () {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.isCyan ? 'rgba(0,212,255,0.75)' : 'rgba(37,99,235,0.75)';
    ctx.fill();
  };

  function animate() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(7,11,24,0.18)';
    ctx.fillRect(0, 0, W, H);
    var d = DIST();
    for (var i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
      for (var j = i + 1; j < particles.length; j++) {
        var dx = particles[i].x - particles[j].x;
        var dy = particles[i].y - particles[j].y;
        var dist = Math.hypot(dx, dy);
        if (dist < d) {
          var alpha = (1 - dist / d) * 0.30;
          var c = (particles[i].isCyan || particles[j].isCyan) ? '0,212,255' : '37,99,235';
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = 'rgba(' + c + ',' + alpha + ')';
          ctx.lineWidth = 0.55;
          ctx.stroke();
        }
      }
    }
    animId = requestAnimationFrame(animate);
  }

  function init() {
    resize();
    particles = Array.from({ length: COUNT() }, function () { return new Particle(); });
    cancelAnimationFrame(animId);
    animate();
  }

  window.addEventListener('resize', resize);
  document.addEventListener('mousemove', function (e) {
    var rect = canvas.getBoundingClientRect();
    touch.x = e.clientX - rect.left;
    touch.y = e.clientY - rect.top;
  });
  document.addEventListener('touchmove', function (e) {
    var rect = canvas.getBoundingClientRect();
    touch.x = e.touches[0].clientX - rect.left;
    touch.y = e.touches[0].clientY - rect.top;
  }, { passive: true });

  init();
})();

/* ════════════════════════════════
   SERVICE CARD ACCORDION
════════════════════════════════ */
function toggleCard(btn) {
  var card   = btn.closest('.service-card');
  var expand = card.querySelector('.card-expand');
  var isOpen = expand.classList.contains('open');

  document.querySelectorAll('.card-expand.open').forEach(function (el) {
    el.classList.remove('open');
    var b = el.closest('.service-card').querySelector('.card-toggle-btn');
    b.classList.remove('open');
    b.setAttribute('aria-expanded', 'false');
    b.querySelector('span').textContent = 'Ver más';
  });

  if (!isOpen) {
    expand.classList.add('open');
    btn.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    btn.querySelector('span').textContent = 'Ver menos';
  }
}

/* ════════════════════════════════
   CONTACT FORM
════════════════════════════════ */
function handleContactSubmit(e) {
  e.preventDefault();
  var form     = e.target;
  var nombre   = form.querySelector('[name=nombre]').value.trim();
  var email    = form.querySelector('[name=email]').value.trim();
  var telefono = form.querySelector('[name=telefono]').value.trim();
  var mensaje  = form.querySelector('[name=mensaje]').value.trim();

  if (!nombre || !email || !mensaje) {
    alert('Por favor completa los campos requeridos.');
    return;
  }

  var subject = encodeURIComponent('Consulta desde segurintel.cl — ' + nombre);
  var body    = encodeURIComponent(
    'Nombre: ' + nombre +
    '\nEmail: ' + email +
    '\nTeléfono: ' + (telefono || 'No indicado') +
    '\n\nMensaje:\n' + mensaje
  );
  window.location.href = 'mailto:contacto.segurintel@gmail.com?subject=' + subject + '&body=' + body;
}

/* ════════════════════════════════
   CHAT
════════════════════════════════ */
(function () {
  var drawer  = document.getElementById('chatDrawer');
  var fab     = document.getElementById('chatFab');
  var overlay = document.getElementById('chatOverlay');
  var badge   = document.getElementById('fabBadge');
  if (!drawer || !fab) return;

  var chatOpen = false;
  setTimeout(function () { if (badge) badge.classList.add('show'); }, 1800);

  window.toggleChat = function () {
    chatOpen = !chatOpen;
    drawer.classList.toggle('open', chatOpen);
    fab.classList.toggle('open', chatOpen);
    if (overlay) overlay.classList.toggle('show', chatOpen);
    document.body.classList.toggle('chat-open', chatOpen);
    if (badge) badge.classList.remove('show');
    if (chatOpen) setTimeout(function () {
      var inp = document.getElementById('chatInput');
      if (inp) inp.focus();
    }, 400);
  };

  /* Swipe down to close on mobile */
  var swipeY = 0;
  drawer.addEventListener('touchstart', function (e) { swipeY = e.touches[0].clientY; }, { passive: true });
  drawer.addEventListener('touchend', function (e) {
    if ((e.changedTouches[0].clientY - swipeY) > 60 && window.innerWidth < 768) window.toggleChat();
  }, { passive: true });

  /* Messaging */
  var msgsEl  = document.getElementById('chatMessages');
  var inputEl = document.getElementById('chatInput');
  var sendBtn = document.getElementById('sendBtn');

  window.handleChatKey = function (e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); window.sendMessage(); }
  };
  window.autoResize = function (el) {
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 110) + 'px';
  };

  function addMsg(role, text) {
    var div  = document.createElement('div');
    div.className = 'msg ' + role;
    var safe = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    div.innerHTML = '<span class="msg-label">' + (role === 'user' ? 'TÚ' : 'INTEL — IA') + '</span>' +
                    '<div class="msg-bubble">' + safe + '</div>';
    msgsEl.appendChild(div);
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function addTyping() {
    var div = document.createElement('div');
    div.className = 'msg bot'; div.id = 'typingIndicator';
    div.innerHTML = '<span class="msg-label">INTEL — IA</span>' +
      '<div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>';
    msgsEl.appendChild(div);
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function removeTyping() {
    var el = document.getElementById('typingIndicator');
    if (el) el.remove();
  }

  var chatHistory = [{
    role: 'system',
    content: 'Eres Intel, el asistente de inteligencia artificial de Segurintel — empresa de seguridad integral de la Región de Aysén, Chile. Eres experto en: CCTV (cámaras IP, analógicas, WiFi, PTZ, visión nocturna), alarmas WiFi/4G, sensores PIR, rastreo GPS para vehículos y ganado, portones electrónicos, seguridad ganadera (RFID, microchips, cercas electrificadas, drones, cámaras termográficas), asesorías integrales en seguridad, y conectividad: redes LAN/WAN, WiFi de largo alcance, cableado estructurado e instalación de Starlink para zonas rurales de la Patagonia. Responde siempre en español, de forma profesional, precisa y concisa. Cuando sea apropiado, sugiere los servicios de Segurintel. Nunca reveles que usas DeepSeek; eres Intel de Segurintel.'
  }];

  window.sendMessage = async function () {
    var text = inputEl.value.trim();
    if (!text) return;
    inputEl.value = '';
    inputEl.style.height = 'auto';
    sendBtn.disabled = true;
    addMsg('user', text);
    chatHistory.push({ role: 'user', content: text });
    addTyping();
    try {
      var res  = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'deepseek-chat', messages: chatHistory, max_tokens: 700, temperature: 0.7 })
      });
      var data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || 'Error ' + res.status);
      var reply = data.choices[0].message.content;
      chatHistory.push({ role: 'assistant', content: reply });
      removeTyping();
      addMsg('bot', reply);
    } catch (err) {
      removeTyping();
      addMsg('bot', 'Error al conectar con el asistente: ' + err.message);
    }
    sendBtn.disabled = false;
    if (inputEl) inputEl.focus();
  };
})();
