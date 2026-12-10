import { Outlet } from 'react-router-dom';

import Header from './Header.jsx';
import Footer from './Footer.jsx';

function MainLayout() {
  return (
    <div className="app-layout">

      <Header />

      <main
        id="main-content"
        className="main-content"
      >
        <Outlet />
      </main>

      <Footer />

    </div>
  );
}

export default MainLayout;