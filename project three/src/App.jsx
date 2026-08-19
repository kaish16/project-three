import Git from './Git.jsx';
import './App.css';

function App() {
  return (
    <div className="app-shell">
      <div className="bg-glow glow-cyan"></div>
      <div className="bg-glow glow-violet"></div>

      <header className="app-head">
        <h1 className="brand-title">GitHub Profile Finder</h1>
        <p className="brand-subtitle">Inspect developer stats and repositories instantly</p>
      </header>

      <main className="main-content">
        <Git />
      </main>

      <footer className="app-foot">
        Change is the end result of all true learning 🥇
      </footer>
    </div>
  );
}

export default App;