import React from 'react'
import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom'
import Input from "../../PrimaryComponents/Input/Input.jsx"
import Button from "../../PrimaryComponents/Button/Button.jsx"
import { Pill, HeartPulse, Users, Calendar, CheckCircle } from 'lucide-react';
import './SignIn.css'

const SignIn = () => {

  const navigate = useNavigate();
  const [loading, setloading] = useState(false)
  const [userdetail, setUserdetail] = useState({ email: "", password: "" })

  const handleInputChange = (e) => {
    console.log(e.target.value, e.target.name);
    const name = e.target.name;
    const value = e.target.value
    setUserdetail({ ...userdetail, [name]: value })
  }
    
  const Login = async () => {
    if (!userdetail.email || !userdetail.password) {
      return toast.error("Please fill in all fields");
    }

    setloading(true);
    const baseUrl = import.meta.env.VITE_API_BASE_URL;

    try {
         const res = await axios.post(`${baseUrl}/signin`, {
            email: userdetail.email.trim(),
            password: userdetail.password.trim()
      }, {
        withCredentials: true
      });

      toast.success(res.data?.message || "Login Successful");
      localStorage.setItem("auth_token", res.data.token);
      navigate("/dashboard");

    } catch (err) {
      console.error("Login Error:", err);
      const msg = err.response?.data?.message || "Login failed. Check your connection.";
      toast.error(msg);
    } finally {
      setloading(false);
    }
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
        
        {/* Ambient Decorative Lighting */}
        <div className="absolute top-[-10%] left-[-10%] w-72 h-72 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-80 h-80 rounded-full bg-cyan-300/20 blur-3xl pointer-events-none"></div>
        
        {/* Content Showcase */}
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
          
          <p className="text-sm mt-8 opacity-80">
            Need help? <a href="/help" className="underline hover:text-cyan-200 transition-colors">Get Support</a>
          </p>
        </div>

        {/* Footer info matching layout specifications */}
        <footer className="z-10 mt-8 lg:mt-0 text-center opacity-60 text-xs">
          <p>© 2026 MedTrack. All rights reserved.</p>
        </footer>
      </div>

      {/* Right/Bottom Panel: Authentication Fields */}
      <div id="body" className="w-full lg:w-[55%] flex justify-center items-center p-4 md:p-12">
        <div className="body2 w-full max-w-lg bg-white p-6 md:p-10 rounded-2xl shadow-xl border border-gray-100">
          
          <div className="text-center mb-8">
            <h3 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">Welcome Back!</h3>
            <p className="text-gray-500 text-sm">
              Don't have an account? <Link to="/signup" className="text-[#0d6efd] font-semibold hover:underline ml-1">Sign Up</Link>
            </p>
          </div>

          {/* Core Input Stack */}
          <div className="space-y-4">
            <Input name={"email"} placeholder={"Enter your Email"} type={"email"} style={"form-input-custom"} onChange={handleInputChange} label={"Email"} />
            <Input name={"password"} placeholder={"Enter your Password"} type={"password"} style={"form-input-custom"} onChange={handleInputChange} label={"Password"} />
          </div>

          <div className="mt-4 text-right">
            <Link to="/reset-password" className="text-sm text-gray-500 hover:text-[#0d6efd] transition-colors font-medium">Forgot your password?</Link>
          </div>
        
          <div className="mt-6">
            <Button loading={loading} text={"Login"} style={"btn-submit-custom"} onClick={Login} />
          </div>

          <p className="text-center mt-4 text-xs text-gray-400">
            By signing in, you agree to our <Link to="/termsofservice" className="text-[#0d6efd] hover:underline">Terms of Service</Link>
          </p>

          {/* Social Divider */}
          <div id="createText" className="my-6 text-center text-xs font-semibold text-gray-400 tracking-wider uppercase">
            Or Sign in using
          </div>

          {/* Social Authentication */}
          <div className="flex justify-center">
            <Button src={"https://res.cloudinary.com/dc4fx7sbe/image/upload/v1760658494/google_dmivpl.png"} text={" Continue with Google"} style={"btn-google-custom"}/>
          </div>

        </div>
      </div>
    </div>
  )
}

export default SignIn