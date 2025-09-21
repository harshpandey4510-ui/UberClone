import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export const CaptainSignup = () => {
     const [email, setEmail] = useState('')
        const [password, setPassword] = useState('')
        const [firstName, setFirstName] = useState('')
        const [lastName, setLastName] = useState('')
        const [userData, setUserData] = useState({})
    
        const submitHandler = (e) => {
            e.preventDefault();
            setUserData({
                fullName:{
                    firstName: firstName,
                    lastName: lastName
                },
                email: email,
                password: password
            })
            console.log(userData);
            setEmail('')
            setFirstName('')
            setLastName('')
            setPassword('')
        }
    

  return (
    <div>
      <div className='py-5 px-5 h-screen flex flex-col justify-between'>
        <div>
          <img
            className="w-20 mb-10"
            src="https://logos-world.net/wp-content/uploads/2020/05/Uber-Emblem.png"
            alt="Uber logo"
          />
          <form onSubmit={(e) => {
            submitHandler(e)
          }}>

            <h3 className='text-lg w-full font-medium mb-2'>What's our captain's name</h3>
            <div className='flex gap-4 mb-6'>
              <input
                required
                className='bg-[#eeeeee] w-1/2 rounded px-4 py-2 border text-lg placeholder:text-base'
                type="text"
                placeholder="Firstname"
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value);
                }}
              />
              <input
                required
                className='bg-[#eeeeee] w-1/2 rounded px-4 py-2 border text-lg placeholder:text-base'
                type="text"
                placeholder="Lastname"
                value={lastName}
                onChange={(e) => {
                  setLastName(e.target.value);
                }}
              />
            </div>

            <h3 className='text-lg font-medium mb-2'>What's our captain's email</h3>
            <input
              required
                value={email}
                onChange={(e) =>{
                    setEmail(e.target.value);
                } }
              className='bg-[#eeeeee] mb-6 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
              type="email"
              placeholder="email@example.com"
            />

            <h3 className='text-lg font-medium mb-2'>Enter Password</h3>
            <input
              className='bg-[#eeeeee] mb-6 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              required type="password"
              placeholder="password"
            />

            <button
              className='bg-[#111] text-white font-semibold mb-3 rounded px-4 py-2  w-full text-lg placeholder:text-base'>
              Login</button>

          </form>
          <p className='text-center'>Already have a account? <Link to='/captainlogin' className='text-blue-600'>Login here</Link></p>
        </div>
        <div>
         <p className='text=[10px] leading-tight'> This site is protected by reCAPTCHA and the <span className='underline'>Google
             Policy</span> and <span className='underline'>Terms of Service</span> apply.
            </p> 
        </div>
      </div>
    </div>
  )
}

export default CaptainSignup