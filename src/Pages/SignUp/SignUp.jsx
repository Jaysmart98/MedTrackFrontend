import React from 'react'
import { useState } from 'react'
import axios from 'axios';
import { toast } from 'react-toastify'
import Input from "../../PrimaryComponents/Input/Input.jsx"
import Button from "../../PrimaryComponents/Button/Button.jsx"
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom'
import { Pill, HeartPulse, Users, Calendar, CheckCircle } from 'lucide-react';
import './SignUp.css'

import GoogleSignInButton from '../../PrimaryComponents/GoogleSignInButton/GoogleSignInButton.jsx';

const SignUp = () => {
  const navigate = useNavigate();

  const [loading, setloading] = useState(false)
   
  const [userdetail, setUserdetail] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    setUserdetail((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const Register = async () => {
    if (!userdetail.username || !userdetail.email || !userdetail.password) {
      return toast.warn("All fields are required");
    }

    if (userdetail.password !== userdetail.confirmPassword) {
      return toast.error("Passwords do not match");
    }

    setloading(true);
    const baseUrl = import.meta.env.VITE_API_BASE_URL;

    try {
      const res = await axios.post(`${baseUrl}/signup`, {
        username: userdetail.username,
        email: userdetail.email,
        password: userdetail.password
      });

      toast.success(res.data?.message || "Verify your email to continue");
      navigate("/signin");
    } catch (err) {
      const msg = err.response?.data?.message || "Server connection failed";
      toast.error(msg);
    } finally {
      setloading(false);
    }
  };

  const handleCredentialResponse = (response) => {
    const idToken = response.credential;
    const baseUrl = import.meta.env.VITE_API_BASE_URL;

    fetch(`${baseUrl}/api/auth/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken: idToken }),
    })
    .then(res => res.json())
    .then(data => {
        console.log("Authentication successful:", data);
        localStorage.setItem("auth_token", data.token);
        navigate("/dashboard");
    })
    .catch(error => console.error("Auth error:", error));
  };

  const coreFeatures = [
      { icon: Pill, text: "Medication Schedule & Reminders" },
      { icon: HeartPulse, text: "Health Metrics (BP, Sugar, Weight)" },
      { icon: Users, text: "Family Member Profiles" },
      { icon: Calendar, text: "Doctor Appointment Reminders" },
      { icon: CheckCircle, text: "Adherence Reports & Insights" },
  ];

  return (
    <div id="SignUpPage" className="min-h-screen w-screen flex flex-col lg:flex-row font-sans bg-[#f4f7f6]">
      
      {/* Left/Top Panel: Brand Showcase */}
      <div className="landing-page relative w-full lg:w-[45%] flex flex-col justify-between items-center text-white p-6 md:p-12 overflow-hidden lg:rounded-r-3xl shadow-2xl">
        
        {/* Modern Ambient Glowing Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-72 h-72 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-80 h-80 rounded-full bg-cyan-300/20 blur-3xl pointer-events-none"></div>
        
        {/* Middle Content Wrapper */}
        <div id="container" className="z-10 my-auto flex flex-col items-center max-w-md w-full">
          <img 
            id="loGo" 
            className="w-20 h-20 object-contain mb-4 filter drop-shadow-md" 
            src="https://res.cloudinary.com/dc4fx7sbe/image/upload/v1760653241/pill_j4t94m.png" 
            alt="MedTrack Logo"
          />
          <h1 className="Med text-4xl lg:text-5xl font-black tracking-tight mb-2">MedTrack</h1>
          <h2 className="welcome-text text-lg lg:text-xl font-medium opacity-90 mb-4">Your Personal Health Manager</h2>
          <p className="text-sm lg:text-base opacity-80 mb-8 max-w-sm">
            Manage medication schedules, track vital health metrics, and never miss a beat on your health journey.
          </p>

          {/* Feature List */}
          <ul className="w-full flex flex-col gap-3 px-2">
            {coreFeatures.map((feature, index) => (
              <li key={index} className="list w-full flex items-center gap-4 bg-white/10 backdrop-blur-md border border-white/10 p-3 rounded-xl transition-all duration-300 hover:bg-white/15">
                <div className="p-2 bg-white/20 rounded-lg shrink-0">
                  <feature.icon className="w-5 h-5 text-white" />
                </div>
                <span className="font-medium text-sm md:text-base text-white text-left">{feature.text}</span>
              </li>
            ))}
          </ul>

          <button className="start mt-8 w-full sm:w-auto" onClick={() => navigate('/signin')}> 
            Start Your Free Trial Now!
          </button>
          
          <p className="text-sm mt-4 opacity-80">
            Need help? <a href="/help" className="underline hover:text-cyan-200 transition-colors">Get Support</a>
          </p>
        </div>

        {/* Brand Footer */}
        <footer className="z-10 mt-8 lg:mt-0 text-center opacity-60 text-xs">
          <p>© 2026 MedTrack. All rights reserved.</p>
        </footer>
      </div>

      {/* Right/Bottom Panel: Form Fields */}
      <div id="body" className="w-full lg:w-[55%] flex justify-center items-center p-4 md:p-12">
        <div className="body2 w-full max-w-lg bg-white p-6 md:p-10 rounded-2xl shadow-xl border border-gray-100">
          
          <div className="text-center mb-8">
            <h3 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">Create an Account</h3>
            <p className="text-gray-500 text-sm">
              Already have an account? <Link to="/signin" className="text-[#0d6efd] font-semibold hover:underline ml-1">Sign In</Link>
            </p>
          </div>

          {/* Registration Input Form */}
          <div className="space-y-4">
            <Input name={"username"} placeholder={"Enter Username"} type={"text"} style={"form-input-custom"} onChange={handleInputChange} label={"Username"}/>
            <Input name={"email"} placeholder={"Enter Email Address"} type={"email"} style={"form-input-custom"} onChange={handleInputChange} label={"Email"}/>
            <Input name={"password"} placeholder={"Enter Password"} type={"password"} style={"form-input-custom"} onChange={handleInputChange} label={'Password'}/>
            <Input name={"confirmPassword"} placeholder={"Confirm Password"} type={"password"} style={"form-input-custom"} onChange={handleInputChange} label={'Confirm Password'}/> 
          </div>
        
          <div className="mt-6">
            <Button loading={loading} text={"Create Account"} style={"btn-submit-custom"} onClick={Register}/>
          </div>

          <p className="text-center mt-4 text-xs text-gray-400">
            By creating an account, you agree to our <a href="https://med-track-frontend.vercel.app/termsofservice" className="text-[#0d6efd] hover:underline">Terms of Service</a>
          </p>

          {/* Divider line */}
          <div id="createText" className="my-6 text-center text-xs font-semibold text-gray-400 tracking-wider uppercase">
            Or sign up using
          </div>

          {/* Social Auth Option */}
          <div className="flex justify-center">
            <Button onSignInSuccess={handleCredentialResponse} src={"https://res.cloudinary.com/dc4fx7sbe/image/upload/v1760658494/google_dmivpl.png"} id="GoogleSignInButton" text={" Continue with Google"} style={"btn-google-custom"}/>
          </div>

        </div>
      </div>

    </div>
  )
}

export default SignUp