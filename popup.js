document.addEventListener('DOMContentLoaded', () => {
  const tabNameInput = document.getElementById('tabName');
  const tabColorInput = document.getElementById('tabColor');
  const colorValue = document.getElementById('colorValue');
  const applyBtn = document.getElementById('applyBtn');
  const resetBtn = document.getElementById('resetBtn');
  const statusDiv = document.getElementById('status');
  const colorBtns = document.querySelectorAll('.color-btn');
  const changeIconCheckbox = document.getElementById('changeIcon');
  const iconOptions = document.getElementById('iconOptions');
  const presetColors = document.getElementById('presetColors');

  // Manejar checkbox de cambiar icono
  changeIconCheckbox.addEventListener('change', (e) => {
    const isChecked = e.target.checked;
    iconOptions.classList.toggle('hidden', !isChecked);
    presetColors.classList.toggle('hidden', !isChecked);
  });

  // Actualizar el valor mostrado del color
  tabColorInput.addEventListener('input', (e) => {
    colorValue.textContent = e.target.value;
    updateActiveColorBtn(e.target.value);
  });

  // Manejar colores predefinidos
  colorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const color = btn.dataset.color;
      tabColorInput.value = color;
      colorValue.textContent = color;
      updateActiveColorBtn(color);
    });
  });

  function updateActiveColorBtn(color) {
    colorBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.color === color);
    });
  }

  // Mostrar estado
  function showStatus(message, isError = false) {
    statusDiv.textContent = message;
    statusDiv.className = 'status ' + (isError ? 'error' : 'success');
    setTimeout(() => {
      statusDiv.className = 'status';
    }, 3000);
  }

  // Aplicar cambios
  applyBtn.addEventListener('click', async () => {
    const newName = tabNameInput.value.trim();
    const newColor = tabColorInput.value;
    const changeIcon = changeIconCheckbox.checked;

    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: applyCustomization,
        args: [newName, newColor, changeIcon]
      });

      showStatus('✓ Cambios aplicados correctamente');
    } catch (error) {
      console.error('Error:', error);
      showStatus('✗ Error al aplicar cambios', true);
    }
  });

  // Restaurar original
  resetBtn.addEventListener('click', async () => {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: resetCustomization
      });

      tabNameInput.value = '';
      showStatus('✓ Pestaña restaurada');
    } catch (error) {
      console.error('Error:', error);
      showStatus('✗ Error al restaurar', true);
    }
  });
});

// Función que se inyecta en la página para aplicar personalización
function applyCustomization(newName, newColor, changeIcon) {
  // Guardar valores originales si no existen
  if (!window._originalTitle) {
    window._originalTitle = document.title;
  }
  if (!window._originalFavicon) {
    const existingFavicon = document.querySelector('link[rel*="icon"]');
    window._originalFavicon = existingFavicon ? existingFavicon.href : null;
  }

  // Cambiar título
  if (newName) {
    document.title = newName;
  }

  // Solo cambiar el favicon si el usuario lo ha seleccionado
  if (changeIcon) {
    // Crear favicon con el color seleccionado
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    
    // Dibujar un círculo con el color
    ctx.beginPath();
    ctx.arc(16, 16, 14, 0, 2 * Math.PI);
    ctx.fillStyle = newColor;
    ctx.fill();
    
    // Agregar un borde sutil
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Aplicar el nuevo favicon
    let favicon = document.querySelector('link[rel="icon"]');
    if (!favicon) {
      favicon = document.createElement('link');
      favicon.rel = 'icon';
      document.head.appendChild(favicon);
    }
    favicon.type = 'image/png';
    favicon.href = canvas.toDataURL('image/png');

    // También actualizar shortcut icon si existe
    const shortcutIcon = document.querySelector('link[rel="shortcut icon"]');
    if (shortcutIcon) {
      shortcutIcon.href = canvas.toDataURL('image/png');
    }
  }
}

// Función para restaurar valores originales
function resetCustomization() {
  // Restaurar título
  if (window._originalTitle) {
    document.title = window._originalTitle;
  }

  // Restaurar favicon
  if (window._originalFavicon) {
    const favicon = document.querySelector('link[rel="icon"]');
    if (favicon) {
      favicon.href = window._originalFavicon;
    }
  } else {
    // Si no había favicon original, remover el creado
    const favicon = document.querySelector('link[rel="icon"]');
    if (favicon) {
      favicon.remove();
    }
  }

  // Limpiar variables guardadas
  delete window._originalTitle;
  delete window._originalFavicon;
}
