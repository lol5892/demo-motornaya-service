const price = new Intl.NumberFormat('ru-RU', {style:'currency', currency:'RUB', maximumFractionDigits:0});
const find = (selector) => document.querySelector(selector);
const vehicle = find('#vehicle');
const service = find('#service');
function updatePrice() {
  const rounded = Math.round(Number(vehicle.value) * Number(service.value) / 50) * 50;
  find('#cost').value = price.format(rounded);
}
find('#estimate').addEventListener('input', updatePrice);
find('#estimate').addEventListener('submit', event => {
  event.preventDefault();
  find('#book-brand').selectedIndex = vehicle.selectedIndex;
  find('#book-service').selectedIndex = service.selectedIndex;
  find('#date').focus({preventScroll:true});
  find('#contact').scrollIntoView();
});
updatePrice();

const date = find('#date');
const slot = find('#slot');
const today = new Date();
function formatDate(value) {
  return [value.getFullYear(), String(value.getMonth()+1).padStart(2,'0'), String(value.getDate()).padStart(2,'0')].join('-');
}
date.min = formatDate(today);
const nextDay = new Date(today);
nextDay.setDate(nextDay.getDate()+1);
if (nextDay.getDay() === 0) nextDay.setDate(nextDay.getDate()+1);
date.value = formatDate(nextDay);
function updateSlots() {
  const selected = date.valueAsDate;
  const sunday = selected && selected.getUTCDay() === 0;
  let slots = date.validity.valid && !sunday ? ['09:30', '11:00', '14:30', '17:00'] : [];
  if (date.value === date.min) {
    const currentTime = String(today.getHours()).padStart(2,'0') + ':' + String(today.getMinutes()).padStart(2,'0');
    slots = slots.filter(time => time > currentTime);
  }
  slot.replaceChildren(...(slots.length ? slots.map(time => new Option(time)) : [new Option('Нет свободных окон', '')]));
}
date.addEventListener('input', updateSlots);
updateSlots();
find('#appointment').addEventListener('submit', event => {
  event.preventDefault();
  event.currentTarget.querySelector('[role=status]').textContent = 'Демо: выбранное окно ' + date.value.split('-').reverse().join('.') + ', ' + slot.value + '. Запись не отправлена.';
});
const dialog = find('#lightbox');
for (const photo of document.querySelectorAll('.photo')) {
  photo.addEventListener('click', () => {
    const image = dialog.querySelector('img');
    image.src = photo.dataset.image;
    image.alt = photo.dataset.caption;
    dialog.querySelector('figcaption').textContent = photo.dataset.caption;
    dialog.showModal();
  });
}
dialog.querySelector('.close').addEventListener('click', () => dialog.close());

