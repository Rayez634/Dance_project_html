// Shared JavaScript for all five pages

// 1. Mobile navigation: event handling and DOM manipulation.
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));
}

// Highlight the current page in the navigation menu.
const currentFile = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('#mainNav a[data-page]').forEach(link => {
  if (link.dataset.page === currentFile) {
    link.classList.add('current-page');
    link.setAttribute('aria-current', 'page');
  }
});

// 2. Filter the class timetable by dance style (classes.html).
const styleFilter = document.getElementById('styleFilter');
if (styleFilter) {
  const rows = [...document.querySelectorAll('#timetableBody tr')];
  const count = document.getElementById('classCount');
  const noClasses = document.getElementById('noClasses');
  styleFilter.addEventListener('change', () => {
    const chosen = styleFilter.value;
    let visible = 0;
    rows.forEach(row => {
      const matches = chosen === 'all' || row.dataset.style === chosen;
      row.hidden = !matches;
      if (matches) visible++;
    });
    count.textContent = `${visible} ${visible === 1 ? 'session' : 'sessions'}`;
    noClasses.hidden = visible !== 0;
  });
}

// 3. Embedded video gallery tabs (gallery.html).
const videos = {
  hiphop: { id: 'ZWk19ILY1og', title: '01 / HIP-HOP SESSION', description: 'Find the beat. Own the floor.' },
  ballet: { id: 'dQw4w9WgXcQ', title: '02 / BALLET SESSION', description: 'Strength, balance and beautiful lines.' },
  salsa: { id: '8fO2gQ6W4eM', title: '03 / SALSA SESSION', description: 'Connect to the rhythm and move together.' }
};
const videoTabs = document.querySelectorAll('.tab');
const danceVideo = document.getElementById('danceVideo');
if (videoTabs.length && danceVideo) {
  videoTabs.forEach(tab => tab.addEventListener('click', () => {
    videoTabs.forEach(item => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    const video = videos[tab.dataset.video];
    danceVideo.src = `https://www.youtube-nocookie.com/embed/${video.id}`;
    document.getElementById('videoNumber').textContent = video.title;
    document.getElementById('videoDescription').textContent = video.description;
  }));
}

// 4. Sign-up form validation (signup.html).
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  const formMessage = document.getElementById('formMessage');
  const clearErrors = () => {
    ['nameError', 'emailError', 'styleError', 'consentError'].forEach(id => {
      document.getElementById(id).textContent = '';
    });
    formMessage.textContent = '';
    formMessage.className = 'form-message';
  };

  signupForm.addEventListener('submit', event => {
    event.preventDefault();
    clearErrors();
    const name = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const style = document.getElementById('danceStyle').value;
    const consent = document.getElementById('consent').checked;
    let valid = true;

    if (name.length < 2) {
      document.getElementById('nameError').textContent = 'Please enter your name (at least 2 characters).';
      valid = false;
    }
    const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    if (!emailPattern.test(email)) {
      document.getElementById('emailError').textContent = 'Please enter a valid email address.';
      valid = false;
    }
    if (!style) {
      document.getElementById('styleError').textContent = 'Please choose a dance style.';
      valid = false;
    }
    if (!consent) {
      document.getElementById('consentError').textContent = 'Please agree to be contacted.';
      valid = false;
    }
    if (!valid) {
      formMessage.textContent = 'Please check the highlighted fields and try again.';
      formMessage.classList.add('failure');
      return;
    }

    // Front-end demo only. A backend is needed to save or email real registrations.
    formMessage.textContent = `Thanks, ${name}! Your demo sign-up is valid for ${style}.`;
    formMessage.classList.add('success');
    signupForm.reset();
  });
}
