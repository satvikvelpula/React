import { Link, Outlet } from 'react-router';
import { useUserContext } from '../hooks/contextHooks';
import { useEffect } from 'react';

const Layout = () => {

  const { user, handleAutoLogin } = useUserContext();

  useEffect(() => {
    handleAutoLogin();
  }, []);
  
  return (  
    <div>
      <nav className="flex justify-between items-center mb-10 px-6 py-4 bg-slate-900/80 backdrop-blur-md rounded-xl">
        <h1 className="text-lg font-semibold text-slate-200">MyApp</h1>

        {/*         <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/profile">Profile</Link></li>
          <li><Link to="/upload">Upload</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/logout">Logout</Link></li>
        </ul>*/}

        <ul className="flex gap-5 list-none">
          <li><Link to="/">Home</Link></li>

          {user ? (
            <>
              <li>{user.username}</li>
              <li><Link className="text-slate-400 hover:text-slate-200 transition" to="/profile">Profile</Link></li>
              <li><Link className="text-slate-400 hover:text-slate-200 transition" to="/logout">Logout</Link></li>
              <li><Link className="text-slate-400 hover:text-slate-200 transition" to="/upload">Upload</Link></li>
            </>
          ) : (
            <li><Link to="/login">Login</Link></li>
          )}
        </ul>


      </nav>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
