import useForm from '../hooks/formHooks';
import { useAuthentication } from '../hooks/apiHooks';
import { useNavigate } from 'react-router';
import { useState } from 'react';
import { useUserContext } from '../hooks/contextHooks';


const LoginForm = () => {
  const { handleLogin } = useUserContext();
  const [error, setError] = useState(null);

  const initValues = {
    username: '',
    password: '',
  };

  const { postLogin } = useAuthentication();
  const navigate = useNavigate();


  const doLogin = async () => {
    try {
      await handleLogin(inputs);
    } catch (e) {
      console.log(e.message);
    }
  };

  const { inputs, handleInputChange, handleSubmit } =
    useForm(doLogin, initValues);
    
  return (
    <div className="max-w-md mx-auto mt-16 p-8 bg-slate-900/80 border border-slate-800 rounded-2xl shadow-2xl backdrop-blur flex flex-col gap-4">
      <h1 className="text-2xl font-semibold text-center text-slate-200">
        Login
      </h1>

      {error && (
        <p className="bg-red-500/10 border border-red-500/30 text-red-400 p-2 rounded-md text-sm text-center">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="loginuser" className="text-sm text-slate-400">
            Username
          </label>
          <input
            name="username"
            type="text"
            id="loginuser"
            onChange={handleInputChange}
            autoComplete="username"
            className="p-2 rounded-md border border-slate-700 bg-slate-900 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="loginpassword" className="text-sm text-slate-400">
            Password
          </label>
          <input
            name="password"
            type="password"
            id="loginpassword"
            onChange={handleInputChange}
            autoComplete="current-password"
            className="p-2 rounded-md border border-slate-700 bg-slate-900 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <button
          type="submit"
          className="mt-2 bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-md font-medium transition active:scale-95"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
