import useForm from '../hooks/formHooks';
import { useAuthentication } from '../hooks/apiHooks';
import { useState } from 'react';

const RegisterForm = () => {
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const { postUser } = useAuthentication();

  const initValues = {
    username: '',
    email: '',
    password: '',
  };

  const doRegister = async () => {
    try {
      const result = await postUser(inputs);

      setSuccess('User registered successfully!');
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Registration failed');
      setSuccess(null);
    }
  };

  const { inputs, handleInputChange, handleSubmit } =
    useForm(doRegister, initValues);


    return (
      <div className="max-w-md mx-auto mt-16 p-8 bg-slate-900/80 border border-slate-800 rounded-2xl shadow-2xl backdrop-blur flex flex-col gap-4">
        <h1 className="text-2xl font-semibold text-center text-slate-200">
          Register
        </h1>
  
        {error && (
          <p className="bg-red-500/10 border border-red-500/30 text-red-400 p-2 rounded-md text-sm text-center">
            {error}
          </p>
        )}
  
        {success && (
          <p className="bg-green-500/10 border border-green-500/30 text-green-400 p-2 rounded-md text-sm text-center">
            {success}
          </p>
        )}
  
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="reguser" className="text-sm text-slate-400">
              Username
            </label>
            <input
              name="username"
              id="reguser"
              type="text"
              onChange={handleInputChange}
              autoComplete="username"
              className="p-2 rounded-md border border-slate-700 bg-slate-900 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
  
          <div className="flex flex-col gap-1">
            <label htmlFor="regemail" className="text-sm text-slate-400">
              Email
            </label>
            <input
              name="email"
              id="regemail"
              type="email"
              onChange={handleInputChange}
              autoComplete="email"
              className="p-2 rounded-md border border-slate-700 bg-slate-900 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
  
          <div className="flex flex-col gap-1">
            <label htmlFor="regpassword" className="text-sm text-slate-400">
              Password
            </label>
            <input
              name="password"
              id="regpassword"
              type="password"
              onChange={handleInputChange}
              autoComplete="new-password"
              className="p-2 rounded-md border border-slate-700 bg-slate-900 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
  
          <button
            type="submit"
            className="mt-2 bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-md font-medium transition active:scale-95"
          >
            Register
          </button>
        </form>
      </div>
    );
};

export default RegisterForm;
