/* Settings you may change. Everything else can stay untouched. */
window.AskRB = window.AskRB || {};

AskRB.config = {
  isLocal: ['localhost', '127.0.0.1', ''].includes(location.hostname),
  LOCAL_API: 'http://127.0.0.1:8000/chat',
  LIVE_API: 'https://pradip-ai-a4sj.onrender.com/chat',
  title: 'NEURON',
  subtitle: 'Online · ask about Pradip or tech',
  welcome: "Hi, I'm NEURON 👋",
  intro: "I'm Pradip's AI assistant. Ask me about his skills, training and experience, or anything in tech.",
  groupLabels: { me: 'About Pradip', web: 'Ask me anything' },
  suggestions: [
    { kind: 'me',  icon: '⚡', label: 'His skills',        q: 'What are Pradip’s skills?' },
    { kind: 'me',  icon: '📚', label: 'His training',      q: 'What training has he completed?' },
    { kind: 'me',  icon: '🎓', label: 'Education',         q: 'Where did he study?' },
    { kind: 'me',  icon: '💼', label: 'Work experience',   q: 'What is his work experience?' },
    { kind: 'web', icon: '📰', label: 'Web design trends', q: 'What are the latest web design trends?' }
  ],
  maxLength: 250,
  slowAfterMs: 6000,
  timeoutMs: 90000
};

AskRB.config.API_URL = AskRB.config.isLocal ? AskRB.config.LOCAL_API : AskRB.config.LIVE_API;