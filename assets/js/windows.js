// Creating, focusing, dragging and closing windows.

let topZ = 1;
let windowCount = 0;

// Pass a url to show a page, or html to show your own content.
function openWindow(name, url, html) {
  const win = document.createElement('section');
  win.className = 'win';

  const content = url
    ? `<iframe src="${url}" title="${name}"></iframe>`
    : `<div class="body">${html}</div>`;

  win.innerHTML = `
    <div class="title">
      <span>${name}</span>
      <span>
        <button class="minimise" aria-label="Minimise">_</button>
        <button class="maximise" aria-label="Maximise">□</button>
        <button class="close" aria-label="Close">✕</button>
      </span>
    </div>
    ${content}`;

  // Offset each new window so they don't stack exactly
  const step = windowCount++ % 6;
  win.style.left = `min(${110 + step * 24}px, 2vw + ${step * 4}px)`;
  win.style.top = `${20 + step * 24}px`;

  const task = document.createElement('button');
  task.textContent = name;

  const focus = () => focusWindow(win, task);
  task.onclick = focus;
  win.onpointerdown = focus;

  win.querySelector('.minimise').onclick = (event) => {
    event.stopPropagation(); // otherwise the window refocuses itself
    win.hidden = true;
    task.classList.remove('on');
  };

  const maximise = win.querySelector('.maximise');
  const toggleMaximise = () => {
    const isMax = win.classList.toggle('maximised');
    maximise.textContent = isMax ? '❐' : '□';
    maximise.setAttribute('aria-label', isMax ? 'Restore' : 'Maximise');
  };
  maximise.onclick = toggleMaximise;
  win.querySelector('.title').ondblclick = (event) => {
    if (!event.target.closest('button')) toggleMaximise();
  };

  win.querySelector('.close').onclick = () => {
    win.remove();
    task.remove();
  };

  makeDraggable(win, win.querySelector('.title'));

  document.body.append(win);
  document.querySelector('#tasks').append(task);
  focus();
}

function focusWindow(win, task) {
  win.hidden = false;
  win.style.zIndex = ++topZ;

  for (const button of document.querySelector('#tasks').children) {
    button.classList.toggle('on', button === task);
  }
}

function makeDraggable(win, handle) {
  handle.onpointerdown = (event) => {
    if (event.target.closest('button') || win.classList.contains('maximised')) return;

    const offsetX = event.clientX - win.offsetLeft;
    const offsetY = event.clientY - win.offsetTop;
    handle.setPointerCapture(event.pointerId);

    handle.onpointermove = (move) => {
      const maxY = window.innerHeight - 60; // stay above the taskbar
      const y = Math.max(0, Math.min(move.clientY - offsetY, maxY));
      win.style.left = `${move.clientX - offsetX}px`;
      win.style.top = `${y}px`;
    };

    handle.onlostpointercapture = () => {
      handle.onpointermove = null;
    };
  };
}