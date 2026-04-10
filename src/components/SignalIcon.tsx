export function SignalIcon({ name }: { name: string }) {
  const s = { width: 20, height: 20 };
  switch (name) {
    case 'github':
      return <svg style={s} viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/></svg>;
    case 'package':
      return <svg style={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>;
    case 'docker':
      return <svg style={s} viewBox="0 0 24 24" fill="currentColor"><path d="M4.82 17.09c-.6 0-1.17-.11-1.69-.3A5.3 5.3 0 011 14.94c-.61-1.08-.81-2.3-.56-3.49.24-1.12.84-2.13 1.72-2.87-.12-.4-.17-.82-.17-1.24 0-.89.24-1.76.7-2.52l.2-.33.33.2c.92.55 1.69 1.33 2.22 2.24a5.8 5.8 0 012.32-.47h.26a3.88 3.88 0 012.38-1.92l.4-.16.08.42c.16.85.02 1.72-.39 2.47h1.5c.28 0 .5.22.5.5s-.22.5-.5.5H2.43c-.74 0-1.44.26-2 .72a3.6 3.6 0 00-1.26 1.99c-.19.84-.05 1.71.38 2.49.42.75 1.08 1.32 1.87 1.6.37.13.77.2 1.18.2H16.5c.93 0 1.76-.5 2.2-1.3.3-.53.38-1.14.25-1.72a2.15 2.15 0 00-1.04-1.36l-.06-.04a.51.51 0 01-.14-.69.51.51 0 01.69-.14l.06.04c.72.42 1.24 1.1 1.44 1.9.2.8.09 1.63-.32 2.36A3.27 3.27 0 0116.5 18H4.82v-.91zM7 8.07H5.5a.5.5 0 010-1H7a.5.5 0 010 1zm2.5 0H8a.5.5 0 010-1h1.5a.5.5 0 010 1zM12 8.07h-1.5a.5.5 0 010-1H12a.5.5 0 010 1zm2.5 0H13a.5.5 0 010-1h1.5a.5.5 0 010 1zM7 10.07H5.5a.5.5 0 010-1H7a.5.5 0 010 1zm2.5 0H8a.5.5 0 010-1h1.5a.5.5 0 010 1zm2.5 0h-1.5a.5.5 0 010-1H12a.5.5 0 010 1zm2.5 0H13a.5.5 0 010-1h1.5a.5.5 0 010 1zM7 12.07H5.5a.5.5 0 010-1H7a.5.5 0 010 1zm2.5 0H8a.5.5 0 010-1h1.5a.5.5 0 010 1zm2.5 0h-1.5a.5.5 0 010-1H12a.5.5 0 010 1z"/></svg>;
    case 'users':
      return <svg style={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>;
    case 'trending-up':
      return <svg style={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>;
    case 'code':
      return <svg style={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>;
    case 'terminal':
      return <svg style={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>;
    case 'download':
      return <svg style={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;
    case 'globe':
      return <svg style={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>;
    case 'eye':
      return <svg style={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
    default:
      return <svg style={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>;
  }
}
