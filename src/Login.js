import React ,{useState}from 'react'    
import './App.css';   
import { Link } from 'react-router-dom';
import validation from './Login_validation';
function Login() {

    const [values,setValues] = useState({
        email: '',
        password: ''
    });

    const [errors, setErrors] = useState({});

    const handleSubmit = (e) => {
        e.preventDefault();
       setErrors(validation(values)); 
    }


    const handleInput = (e) => {
        const { name, value } = e.target;
        setValues((prevValues) => ({
            ...prevValues,
            [name]: value
        }));
    }

  return (

    <div className="flex items-center justify-center min-h-screen bg-sky-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-sm">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Welcome to Login Page
        </h1>
        <form className="space-y-4" action="" onSubmit={handleSubmit}> 
          <div className="form-group">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email:
            </label>
            <input
              onChange={handleInput}
              type="email"
              id="email"
              name="email"
              
              className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.email && <span className="text-red-500 text-sm">{errors.email}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password:
            </label>
            <input
              onChange={handleInput}
              type="password"
              id="password"
              name="password"
             
              className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.password && <span className="text-red-500 text-sm">{errors.password}</span>}
          </div>
          <button
            type="submit" id='login-button'
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg 
                       hover:bg-blue-700 transition duration-200"
          >
            Login
          </button>
            <p className="mt-4 text-sm text-gray-600 text-center">
                Don't have an account?  <Link to="/signup" className="text-blue-600 hover:underline">Go to Sign Up</Link>
            </p>
        </form>
      </div>
    </div>
  )
}

export default Login
