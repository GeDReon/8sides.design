const images = [
  'images/interior1.jpg',
  'images/interior2.jpg',
  'images/interior3.jpg',
  'images/interior4.jpg',
  'images/interior5.jpg',
  'images/interior6.jpg',
  'images/interior7.jpg',
  'images/interior8.jpg',
  'images/interior9.jpg',
  'images/interior10.jpg',
  'images/interior11.jpg',
  'images/interior12.jpg',
  'images/interior13.jpg',
  'images/interior14.jpg',
  'images/interior15.jpg',
  'images/interior16.jpg',
  'images/interior17.jpg'
];

let current = 0;

function changeBackground() {
  document.body.style.backgroundImage = `url('${images[current]}')`;
  current = (current + 1) % images.length;
}

changeBackground(); // начальная загрузка
setInterval(changeBackground, 2000); // каждые 2 секунды