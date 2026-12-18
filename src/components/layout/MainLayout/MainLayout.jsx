import { Outlet } from 'react-router-dom';

import Header from '../Header/Header.jsx';
import Footer from '../Footer/Footer.jsx';

import './MainLayout.css';

function MainLayout() {
  return (
    <div className="app-layout">

      <Header />

      <main id="main-content" className="main-content">
        <Outlet />
      </main>

      <Footer />

    </div>
  );
}

export default MainLayout;
