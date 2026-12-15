const elements = Object.fromEntries(
  ['floors', 'plan', 'plan-image', 'markers', 'room-picker', 'outdoor-areas', 'rooms', 'room-title', 'counter', 'match-note',
   'stage', 'photo', 'previous', 'next', 'empty', 'thumbnails', 'enlarge', 'lightbox',
   'close', 'large-photo', 'lightbox-controls', 'lightbox-previous', 'lightbox-next', 'lightbox-counter'].map(id => [id, document.getElementById(id)])
);
let selectedRoom;
let photoIndex = 0;
let scrollToGallery = false;

function button(label, onClick) {
  const element = document.createElement('button');
  element.type = 'button';
  element.textContent = label;
  element.addEventListener('click', onClick);
  return element;
}

function chooseRoom(room, revealPhoto = true) {
  if (location.hash === '#' + room.id) return;
  scrollToGallery = revealPhoto && Boolean(room.photos.length) && window.matchMedia('(max-width: 720px)').matches;
  location.hash = '#' + room.id;
}

for (const floor of floors) {
  const tab = button(floor.label, () => {
    if (selectedRoom.floor !== floor.id) chooseRoom(rooms.find(room => room.floor === floor.id), floor.id === 'outside');
  });
  tab.dataset.floor = floor.id;
  elements.floors.append(tab);
}

for (const room of rooms.filter(item => item.floor === 'outside')) {
  const area = button(room.name, () => chooseRoom(room));
  area.dataset.area = room.id;
  elements['outdoor-areas'].append(area);
}

function showRoom() {
  const room = rooms.find(item => '#' + item.id === location.hash) || rooms[0];
  const floor = floors.find(item => item.id === room.floor);
  const floorRooms = rooms.filter(item => item.floor === floor.id);
  const focusRoom = document.activeElement?.dataset.room;
  selectedRoom = room;
  photoIndex = 0;
  for (const tab of elements.floors.children) {
    tab.setAttribute('aria-pressed', String(tab.dataset.floor === floor.id));
  }
  const outdoors = floor.id === 'outside';
  elements['outdoor-areas'].hidden = !outdoors;
  elements['room-picker'].hidden = outdoors;
  for (const area of elements['outdoor-areas'].children) {
    area.setAttribute('aria-pressed', String(area.dataset.area === room.id));
  }
  elements.plan.hidden = !floor.crop;
  if (floor.crop) {
    elements['plan-image'].src = 'assets/plan-' + floor.id + '.jpg';
    elements['plan-image'].width = floor.crop[2] - floor.crop[0];
    elements['plan-image'].height = floor.crop[3] - floor.crop[1];
    elements['plan-image'].alt = floor.label + ' floor plan';
  }
  elements.markers.replaceChildren();
  elements.rooms.replaceChildren();
  for (const item of floorRooms) {
    const option = new Option(item.name, item.id, false, item === room);
    elements.rooms.add(option);
    if (!item.point) continue;
    const marker = button('', () => chooseRoom(item));
    marker.className = 'marker';
    marker.dataset.room = item.id;
    marker.title = item.name;
    marker.setAttribute('aria-label', item.name);
    marker.setAttribute('aria-pressed', String(item === room));
    marker.style.left = item.point[0] + '%';
    marker.style.top = item.point[1] + '%';
    elements.markers.append(marker);
    if (focusRoom === item.id) marker.focus({ preventScroll: true });
  }
  elements['room-title'].textContent = room.name;
  elements['match-note'].hidden = !room.tentative;
  elements.stage.hidden = !room.photos.length;
  elements.empty.hidden = Boolean(room.photos.length);
  elements.empty.textContent = room.description ? room.description + ' The listing has no photo of this room.' : 'The listing has no photo of this room.';
  elements.previous.hidden = room.photos.length < 2;
  elements.next.hidden = room.photos.length < 2;
  elements.thumbnails.replaceChildren();
  if (room.photos.length > 1) {
    room.photos.forEach((number, index) => {
      const thumb = button('', () => renderPhoto(index));
      thumb.setAttribute('aria-label', 'Show photo ' + (index + 1));
      const image = document.createElement('img');
      image.src = photoPath(number);
      image.alt = '';
      image.loading = 'lazy';
      thumb.append(image);
      elements.thumbnails.append(thumb);
    });
  }
  renderPhoto(0);
}

function renderPhoto(index) {
  const count = selectedRoom.photos.length;
  elements.counter.textContent = count ? 'Photo ' + (((index + count) % count) + 1) + ' of ' + count : '';
  if (!count) return;
  photoIndex = (index + count) % count;
  const number = selectedRoom.photos[photoIndex];
  elements.photo.src = photoPath(number);
  elements.photo.alt = photoNames[number - 1].replaceAll('-', ' ');
  if (photoNames[number - 1].endsWith('-mockup')) elements.counter.textContent += ' · Mockup';
  elements['large-photo'].src = elements.photo.src;
  elements['large-photo'].alt = elements.photo.alt;
  elements['lightbox-counter'].textContent = elements.counter.textContent;
  elements['lightbox-controls'].hidden = count < 2;
  Array.from(elements.thumbnails.children).forEach((thumbnail, position) => {
    thumbnail.setAttribute('aria-pressed', String(position === photoIndex));
  });
}

elements.rooms.addEventListener('change', () => chooseRoom(rooms.find(room => room.id === elements.rooms.value)));
elements.previous.addEventListener('click', () => renderPhoto(photoIndex - 1));
elements.next.addEventListener('click', () => renderPhoto(photoIndex + 1));
elements.enlarge.addEventListener('click', () => elements.lightbox.showModal());
elements['lightbox-previous'].addEventListener('click', () => renderPhoto(photoIndex - 1));
elements['lightbox-next'].addEventListener('click', () => renderPhoto(photoIndex + 1));
elements.close.addEventListener('click', () => elements.lightbox.close());
window.addEventListener('hashchange', () => {
  if (elements.lightbox.open) elements.lightbox.close();
  showRoom();
  if (scrollToGallery) elements['room-title'].scrollIntoView({ block: 'start' });
  scrollToGallery = false;
});
showRoom();
