document.addEventListener('DOMContentLoaded', () => {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  function activateTab(targetId) {
    // Quitar clase active de todos los botones y paneles
    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabPanels.forEach(panel => panel.classList.remove('active'));

    // Activar el botón y panel seleccionados
    const selectedBtn = document.querySelector(`.tab-btn[data-target="${targetId}"]`);
    const selectedPanel = document.getElementById(targetId);

    if (selectedBtn && selectedPanel) {
      selectedBtn.classList.add('active');
      selectedPanel.classList.add('active');
      // Actualizar el hash en la URL sin saltar la página
      history.replaceState(null, '', `#${targetId}`);
    }
  }

  // Evento clic en cada pestaña
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const target = button.getAttribute('data-target');
      activateTab(target);
    });
  });

  // Si alguien entra con un enlace directo (ej. index.html#sesion-3), abrir esa pestaña
  const initialHash = window.location.hash.replace('#', '');
  if (initialHash) {
    activateTab(initialHash);
  }
});
