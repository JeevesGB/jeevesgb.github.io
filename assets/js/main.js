const icons = document.querySelector('#icons');
const socialIcons = document.querySelector('#socials');
const menu = document.querySelector('#menu');
const startButton = document.querySelector('#start');
const clock = document.querySelector('#clock');

function createLink(name, url) {
  const link = document.createElement('a');
  link.href = url;

  if (url.startsWith('http')) {
    link.target = '_blank';
    link.rel = 'noopener';
  } else {
    link.onclick = (event) => {
      if (event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      openWindow(name, url);
    };
  }

  return link;
}

for (const [name, url, image] of [...projects, ...socials]) {
  const icon = createLink(name, url);
  icon.className = 'icon';
  icon.innerHTML = `<img src="${image}" alt=""><span>${name}</span>`;
  const isSocial = socials.some((social) => social[1] === url);
  const column = isSocial ? socialIcons : icons;
  column.append(icon);

  const menuItem = createLink(name, url);
  menuItem.textContent = name;
  menu.append(menuItem);
}

startButton.onclick = (event) => {
  event.stopPropagation();
  menu.hidden = !menu.hidden;
};

window.addEventListener('click', () => {
  menu.hidden = true;
});

function updateClock() {
  clock.textContent = new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

updateClock();
setInterval(updateClock, 10000);

