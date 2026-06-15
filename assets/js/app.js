document.addEventListener('DOMContentLoaded', () => {
  // Load Components
  const loadComponent = async (id, path) => {
    const el = document.getElementById(id);
    if (el) {
      try {
        const response = await fetch(path);
        if (response.ok) {
          const text = await response.text();
          el.innerHTML = text;
          
          // Re-initialize any scripts within the loaded component if needed
          if (id === 'sidebar-container') {
            initSidebar();
          }
        } else {
          console.error(`Failed to load ${path}`);
        }
      } catch (err) {
        console.error(`Error loading ${path}:`, err);
      }
    }
  };

  Promise.all([
    loadComponent('sidebar-container', '/components/sidebar.html'),
    loadComponent('header-container', '/components/header.html')
  ]).then(() => {
    // Hide loading screen
    const loader = document.getElementById('loading-screen');
    if (loader) {
      setTimeout(() => {
        loader.classList.add('fade-out');
        setTimeout(() => loader.remove(), 500);
      }, 500);
    }
    
    // Highlight active link
    highlightActiveLink();
  });
});

function initSidebar() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const sidebar = document.getElementById('main-sidebar');
  const overlay = document.getElementById('sidebar-overlay');

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('active');
      if (overlay) overlay.classList.toggle('active');
    });
  }

  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('active');
      overlay.classList.remove('active');
    });
  }
}

function highlightActiveLink() {
  const currentPath = window.location.pathname;
  const links = document.querySelectorAll('.sidebar-nav a');
  
  links.forEach(link => {
    const linkPath = new URL(link.href).pathname;
    if (currentPath === linkPath || (currentPath === '/' && linkPath.includes('dashboard.html'))) {
      link.classList.add('active');
    }
  });
}

function fallbackCopyTextToClipboard(text) {
  var textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.top = "0";
  textArea.style.left = "0";
  textArea.style.position = "fixed";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
  } catch (err) {
    console.error('Fallback: Oops, unable to copy', err);
  }
  document.body.removeChild(textArea);
}

// WhatsApp Copy Functionality
document.addEventListener('click', async (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  const btnText = btn.textContent.trim();
  const isCopyBtn = btnText.includes('Copiar para WhatsApp') || 
                    btnText.includes('Copiar Mensagem') || 
                    btnText.includes('Copiar Roteiro') ||
                    btn.querySelector('.lucide-copy');
                    
  if (!isCopyBtn) return;

  const card = btn.closest('.bg-card') || btn.closest('.flex-col.overflow-hidden');
  if (card) {
    let textToCopy = '';
    
    // 1. Procura pela área de texto em Scripts de Vendas e Lead Rescuer
    const scriptBox = card.querySelector('.whitespace-pre-wrap');
    if (scriptBox) {
      const spans = Array.from(scriptBox.querySelectorAll('span'));
      if (spans.length > 0) {
        textToCopy = spans.map(s => s.textContent.trim()).join('\n');
      } else {
        textToCopy = scriptBox.textContent.trim();
      }
    }
    
    // 2. Procura pelo texto do áudio em Áudios Magnéticos
    if (!textToCopy) {
      const audioBox = card.querySelector('p.md\\:text-xl');
      if (audioBox) {
        textToCopy = audioBox.textContent.trim();
      }
    }
    
    // 3. Fallback: procura pela caixa verde de objeção ou pelo último parágrafo
    if (!textToCopy) {
      const greenBox = card.querySelector('.bg-emerald-50\\/50') || card.querySelector('[class*="emerald"]');
      if (greenBox) {
        const p = greenBox.querySelector('p');
        if (p) textToCopy = p.textContent.trim();
      } else {
        const paragraphs = Array.from(card.querySelectorAll('p'));
        if (paragraphs.length > 0) {
          textToCopy = paragraphs[paragraphs.length - 1].textContent.trim();
        }
      }
    }

    if (textToCopy) {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(textToCopy.trim()).then(() => {
          showCopied(btn);
        }).catch(err => {
            console.error('Falha ao copiar texto: ', err);
            fallbackCopyTextToClipboard(textToCopy.trim());
            showCopied(btn);
        });
      } else {
        fallbackCopyTextToClipboard(textToCopy.trim());
        showCopied(btn);
      }
    }
  }
});

function showCopied(btn) {
  const originalText = btn.innerHTML;
  btn.innerHTML = '<span class="text-base leading-none">✅</span>Copiado!';
  btn.style.background = 'linear-gradient(135deg, #10B981 0%, #059669 100%)';
  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.style.background = '';
  }, 2000);
}

// Navigation Back Buttons Fix
document.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const text = btn.textContent.trim();
  if (text.startsWith('Voltar para')) {
    if (text.includes('módulos')) {
      window.location.href = '/lead-rescuer/index.html';
    } else if (text.includes('Scripts') || text.includes('roteiros')) {
      window.location.href = '/sales-scripts/index.html';
    } else {
      window.history.back();
    }
  }
});

// Favicon Injector
if (!document.querySelector('link[rel="icon"]')) {
  const favicons = `
    <link rel="icon" href="/assets/images/favicon-16x16.png" type="image/png">
    <link rel="shortcut icon" href="/assets/images/favicon-32x32.png" type="image/png">
    <link rel="icon" href="/assets/images/android-chrome-192x192.png" type="image/png">
    <link rel="icon" href="/assets/images/android-chrome-512x512.png" type="image/png">
  `;
  document.head.insertAdjacentHTML('beforeend', favicons);
}
