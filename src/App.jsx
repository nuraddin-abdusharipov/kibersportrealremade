import './App.css';
import { NavLink, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import { useEffect, useState } from 'react';

function App() {

  const [user, setUser] = useState(null);

  useEffect(() => {
    const tg = window.Telegram?.WebApp;

    if (tg) {
      tg.ready();
      tg.expand();

      const telegramUser = tg.initDataUnsafe?.user;

      if (telegramUser) {
        setUser(telegramUser);
      }
    }
  }, []);

  return (
    <div className="App">
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tournaments" element={<h1>Turnir</h1>} />
          <Route path="/news" element={<h1>Yangiliklar</h1>} />
          <Route path="/profile" element={<h1>Profil</h1>} />
        </Routes>
        <footer className="app-footer">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? 'app-footer-link active-link' : 'app-footer-link'
          }
        >
          <i className="fa-solid fa-house"></i>
          Uy
        </NavLink>

        <NavLink
          to="/tournaments"
          className={({ isActive }) =>
            isActive ? 'app-footer-link active-link' : 'app-footer-link'
          }
        >
          <i className="fa-solid fa-trophy"></i>
          Turnir
        </NavLink>

        <NavLink
          to="/news"
          className={({ isActive }) =>
            isActive ? 'app-footer-link active-link' : 'app-footer-link'
          }
        >
          <i class="fa-solid fa-bullhorn"></i>
          Yangiliklar
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            isActive ? 'app-footer-link active-link' : 'app-footer-link'
          }
        >
          <i className="fa-solid fa-user"></i>
          Profil
        </NavLink>
      </footer>
      </div>
    </div>
  );
}

export default App;