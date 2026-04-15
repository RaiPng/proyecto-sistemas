document.addEventListener('DOMContentLoaded', () => {
  const dynamicMessage = document.getElementById('dynamicMessage');
  const changeMessageBtn = document.getElementById('changeMessageBtn');
  const likeBtn = document.getElementById('likeBtn');
  const likeCount = document.getElementById('likeCount');
  const modeBtn = document.getElementById('modeBtn');
  const modeText = document.getElementById('modeText');
  const body = document.body;

  const messages = [
    'La 2007–2012 tiene ese equilibrio que enamora a cualquiera que disfrute curvas.',
    'No es solo rápida: tiene presencia, carácter y una silueta que sigue viéndose brutal.',
    'Una supersport bien hecha puede sentirse precisa, ligera y adictiva al mismo tiempo.',
    'La CBR600RR transmite elegancia deportiva sin perder ese toque agresivo que la hace especial.'
  ];

  let currentIndex = 0;
  let count = 0;
  let raceMode = false;

  changeMessageBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % messages.length;
    dynamicMessage.textContent = messages[currentIndex];
    dynamicMessage.classList.remove('reveal');
    void dynamicMessage.offsetWidth;
    dynamicMessage.classList.add('reveal');
  });

  likeBtn.addEventListener('click', () => {
    count += 1;
    likeCount.textContent = count;
    likeCount.classList.remove('pulse');
    void likeCount.offsetWidth;
    likeCount.classList.add('pulse');
  });

  modeBtn.addEventListener('click', () => {
    raceMode = !raceMode;
    body.classList.toggle('race-mode', raceMode);
    modeText.textContent = raceMode ? 'Carrera' : 'Elegante';
    modeBtn.textContent = raceMode ? 'Modo elegante' : 'Modo carrera';
  });
});
