/* Settings you may change. Everything else can stay untouched. */
window.AskRB = window.AskRB || {};

AskRB.config = {
  isLocal: ['localhost', '127.0.0.1', ''].includes(location.hostname),
  LOCAL_API: 'http://127.0.0.1:8000/chat',
  LIVE_API: 'https://rajesh-portfolio-ai.onrender.com/chat',
  title: "NEURON",
  subtitle: 'Online · ask about Pradip or tech',
  welcome: "Hi, I'm NEURON 👋",
  intro: "I'm Pradip's AI assistant. Ask me about his skills, projects and experience, or anything in tech.",
  groupLabels: { me: 'About Pradip', web: 'Ask me anything' },
  suggestions: [
    { kind: 'me',  icon: '⚡', label: 'His skills',      q: 'What are Pradip’s skills?' },
    { kind: 'me',  icon: '🚀', label: 'His projects',    q: 'Tell me about his projects' },
    { kind: 'me',  icon: '🎓', label: 'Education',       q: 'Where does he study?' },
    { kind: 'me',  icon: '💼', label: 'Internship',      q: 'What was his internship?' },
    { kind: 'web', icon: '📰', label: 'Latest Accountant news',  q: 'What is the latest news in Accountant?'},
    { kind: 'me',  icon: '💼', label: 'Work experience', q: 'What is his work experience?' },
    { kind: 'web', icon: '📰', label: 'Web design trends', q: 'What are the latest web design trends?' },

  ],
  maxLength: 500,
  slowAfterMs: 6000,     // show the "server is waking up" note
  timeoutMs: 90000       // give up after this long
};

AskRB.config.API_URL = AskRB.config.isLocal ? AskRB.config.LOCAL_API : AskRB.config.LIVE_API;