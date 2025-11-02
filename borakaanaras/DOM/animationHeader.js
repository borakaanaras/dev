document.addEventListener('DOMContentLoaded', function() {
  const hedef = document.getElementById("animation");
  
  // Metni parçalara ayır
  const parts = [
    { text: " Coding digital", isGradient: false },
    { text: "\n", isLineBreak: true },
    { text: " products with emphasis", isGradient: false },
    { text: "\n", isLineBreak: true },
    { text: " on ", isGradient: false },
    { text: "Visual Design", isGradient: true }
  ];
  
  hedef.innerHTML = '';
  
  let partIndex = 0;
  let charIndex = 0;
  let gradientSpan = null;
  
  function yaz() {
    if (partIndex < parts.length) {
      const part = parts[partIndex];
      
      if (part.isLineBreak) {
        const br = document.createElement('br');
        hedef.appendChild(br);
        partIndex++;
        setTimeout(yaz, 150);
      } else if (charIndex < part.text.length) {
        if (part.isGradient && !gradientSpan && charIndex === 0) {
          gradientSpan = document.createElement('span');
          gradientSpan.className = 'bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent';
          hedef.appendChild(gradientSpan);
        }
        
        const char = part.text.charAt(charIndex);
        if (part.isGradient && gradientSpan) {
          gradientSpan.textContent += char;
        } else {
          hedef.appendChild(document.createTextNode(char));
        }
        
        charIndex++;
        
        setTimeout(yaz, 70);
      } else {
        gradientSpan = null;
        partIndex++;
        charIndex = 0;
        setTimeout(yaz, 50);
      }
    }
  }
  
  yaz();
});

// Hamburger menü toggle
document.addEventListener('DOMContentLoaded', function() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const navContainer = hamburgerBtn ? hamburgerBtn.closest('.container') : null;
  
  if (hamburgerBtn && mobileMenu && navContainer) {
    // Nav container'ı relative yap
    navContainer.classList.add('relative');
    
    hamburgerBtn.addEventListener('click', function() {
      const isHidden = mobileMenu.classList.contains('hidden');
      
      if (isHidden) {
        // Menüyü göster
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('absolute', 'top-full', 'left-0', 'right-0', 'bg-black', 'border-b', 'border-sky-500', 'p-4', 'z-40', 'w-full');
        mobileMenu.classList.remove('lg:block');
      } else {
        // Menüyü gizle
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('absolute', 'top-full', 'left-0', 'right-0', 'bg-black', 'border-b', 'border-sky-500', 'p-4', 'z-40', 'w-full');
        mobileMenu.classList.add('lg:block');
      }
    });
  }
});