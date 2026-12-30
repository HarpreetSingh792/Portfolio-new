// All site text lives here. Replace anything in [brackets].
export const me = {
  name: 'Harpreet Singh',
  role: 'Full-stack developer',
  links: {
    LinkedIn: 'https://www.linkedin.com/in/harpreet-singh-a3501a244',
    Instagram: 'https://www.instagram.com/harpreetsingh71519/',
    GitHub: 'https://github.com/HarpreetSingh792',
    CV: 'https://drive.google.com/file/d/1SfaF_BcLtPMVgkpWVsbzmSNAxIxo2BRb/view',
  },
}

// cam = camera position, look = point it faces, day = 0 (night) to 1 (daylight)
export const scenes = [
  { id: 'intro', menu: 'Home', title: me.name, text: me.role, cam: [0, 0, 12], look: [0, 0, 0], day: 0 },
  { id: 'why', menu: 'Why me', title: 'WHY ME?', text: '[Your 5 skill steps]', cam: [0, 4, 0], look: [0, 6, -14], day: 0 },
  { id: 'city', menu: 'Story', title: 'FROM [CITY]', text: 'By day I [..]. By night I [..].', cam: [0, -4, -18], look: [0, -10, -34], day: 0.1 },
  { id: 'room', menu: 'Room', title: 'COME IN.', text: 'Step into my study.', cam: [0, -9, -36], look: [0, -10, -48], day: 0.35 },
  { id: 'work', menu: 'Projects', title: 'PROJECTS', text: 'WoodWings, a carpentry business website.', cam: [4, -9, -42], look: [3, -10, -48], day: 0.45 },
  { id: 'about', menu: 'About', title: 'ABOUT', text: '[About you]', cam: [0, -5, -62], look: [0, -8, -80], day: 0.9 },
  { id: 'contact', menu: 'Contact', title: 'Stay close', text: 'Find me online.', cam: [0, 0, -88], look: [0, 0, -100], day: 1 },
]
