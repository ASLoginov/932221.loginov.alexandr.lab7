(function(){
  const stage = document.getElementById('stage');
  const countInput = document.getElementById('countInput');
  const buttons = document.querySelectorAll('.btn[data-shape]');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const shape = btn.dataset.shape;
      const count = clamp(parseInt(countInput.value, 10) || 1, 1, 50);
      addShapes(shape, count);
    });
  });

  function addShapes(type, count){
    const rect = stage.getBoundingClientRect();
    for (let i = 0; i < count; i++) {
      const el = createShape(type);
      const size = randomInt(60, 180);
      el.style.setProperty('--size', size + 'px');

      let width, height;
      if (type === 'triangle') {
        width = size * 1.6;
        height = size;
      } else {
        width = height = size;
      }

      const left = randomInt(0, Math.max(0, rect.width - width));
      const top  = randomInt(0, Math.max(0, rect.height - height));
      el.style.left = left + 'px';
      el.style.top = top + 'px';

      stage.appendChild(el);
    }
  }

  function createShape(type){
    const el = document.createElement('div');
    el.classList.add('shape', type);
    el.dataset.shape = type;

    el.addEventListener('click', (e) => {
      if (e.detail === 2) return;
      el.classList.toggle('selected');
    });

    el.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      el.remove();
    });

    return el;
  }

  function randomInt(min, max){ return Math.floor(Math.random() * (max - min + 1)) + min; }
  function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }
})();