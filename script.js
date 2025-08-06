const spinButton = document.getElementById('spin');
const result = document.getElementById('result');

const prizes = ['Секретный подарок', 'Ничего', 'Мерч', 'Стикеры', 'Докс в подарок 🔥'];

spinButton.onclick = () => {
  const lastSpin = localStorage.getItem('lastSpin');
  const now = Date.now();

  if (lastSpin && now - lastSpin < 3 * 24 * 60 * 60 * 1000) {
    alert("Можно крутить только раз в 3 дня!");
    return;
  }

  localStorage.setItem('lastSpin', now);
  const prize = prizes[Math.floor(Math.random() * prizes.length)];
  result.textContent = `🎁 Ваш приз: ${prize}`;
};
