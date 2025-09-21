import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const UserLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');  // Add error state
    const { setUser } = useContext(UserContext);
    const navigate = useNavigate();

    const submitHandler = async (e) => {
        e.preventDefault();
        navigate('/home'); 

        const userData = {
            email,
            password,
        };

        try {
            // Fix: Removed the extra userData argument in the axios request
            const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/api/user/login`, userData);

            console.log("Login Success:", response);

            if (response.status === 200) {
                const data = response.data;
                setUser(data.user);
                console.log("Set user", data.user);
                navigate('/home');
            }
        } catch (error) {
            // Handle error: update the error state
            console.error('Login failed:', error.response || error.message || error);
            setError('Login failed. Please check your credentials or try again later.');
        }

        // Reset form fields
        setEmail('');
        setPassword('');
    };

    return (
        <div className='p-7 h-screen flex flex-col justify-between'>
            <div>
                <img
                    className="w-20 mb-10"
                    src="https://download.logo.wine/logo/Uber/Uber-Logo.wine.png"
                    alt="Uber logo"
                />
                <form onSubmit={submitHandler}>
                    <h3 className='text-lg font-medium mb-2'>What's your email</h3>
                    <input
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className='bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                        type="email"
                        placeholder="email@example.com"
                    />

                    <h3 className='text-lg font-medium mb-2'>Enter Password</h3>
                    <input
                        className='bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        type="password"
                        placeholder="password"
                    />

                    {/* Error Message */}
                    {error && <p className="text-red-600">{error}</p>}

                    <button
                        className='bg-[#111] text-white font-semibold mb-3 rounded px-4 py-2 w-full text-lg placeholder:text-base'>
                        Login
                    </button>
                </form>
                <p className='text-center'>
                    New here? <Link to='/signup' className='text-blue-600'>Create new Account</Link>
                </p>
            </div>
            <div>
                <Link
                    to='/captainlogin'
                    className='bg-[#10b461] flex items-center justify-center text-white font-semibold mb-5 rounded px-4 py-2 w-full text-lg placeholder:text-base'>
                    Sign in as Captain
                </Link>
            </div>
        </div>
    );
};

export default UserLogin;
