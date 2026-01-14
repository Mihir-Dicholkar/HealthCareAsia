// 

import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card } from '../components/ui/card';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../lib/api';

interface LoginFormData {
  email: string;
  password: string;
}

interface LoginResponse {
  token: string;
  admin: {
    id: string;
    email: string;
  };
}

export default function LoginForm() {
  const [loading, setLoading] = useState(false);
const [formData, setFormData] = useState<LoginFormData>({
  email: '',
  password: '',
});

  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setLoading(true);

  try {
    const res = await api.post<LoginResponse>("/auth/login", formData);

    // Store JWT
    localStorage.setItem("adminToken", res.data.token);

    toast.success("Login successful! Redirecting...");

    setTimeout(() => {
      navigate("/");
    }, 800);
  } catch (err: any) {
    toast.error(
      err.response?.data?.message || "Invalid email or password"
    );
  } finally {
    setLoading(false);
  }
};

    

return (
  <div className="relative min-h-screen flex items-center justify-center bg-linear-to-br from-blue-100 via-indigo-100 to-blue-200 overflow-hidden max-w">

    {/* Blobs */}
    <div className="absolute top-0 left-0 w-[350px] h-[350px] bg-blue-300 rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob"></div>
    <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-indigo-300 rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob animation-delay-2000"></div>
    <div className="absolute bottom-0 left-1/2 w-[350px] h-[350px] bg-teal-300 rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob animation-delay-4000"></div>

    {/* Logo */}
    <div className="absolute top-8 left-8 flex items-center gap-3">
      <div className="w-10 h-10 bg-linear-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-md">
       H
      </div>
      <span className="text-2xl font-bold text-gray-800 tracking-wide">
      HealthCareAsia
      </span>
    </div>

    {/* LOGIN CARD – Wider for Desktop */}
    <Card className="
      w-full 
      max-w-lg 
      p-10 
      bg-white/90 
      backdrop-blur-xl 
      shadow-2xl 
      z-10 
      rounded-2xl 
      border border-gray-200
      transform transition-all duration-500
      hover:shadow-xl hover:-translate-y-1
    ">

      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 bg-linear-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-xl">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
      </div>

      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Admin Portal
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label className="text-gray-700 font-medium">Email</Label>
          <Input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className="border-gray-300 focus:border-blue-600 focus:ring-blue-600"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-gray-700 font-medium">Password</Label>
          <Input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            className="border-gray-300 focus:border-blue-600 focus:ring-blue-600"
          />
        </div>

        <Button
          type="submit"
          className="w-full bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3 rounded-lg shadow-md transition-all duration-300 transform hover:scale-[1.02]"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </Button>
      </form>

      <div className="mt-6 text-center text-gray-600">
        <p className="text-sm">Demo credentials:</p>
        <p className="text-sm font-medium">admin@healthcare.com / 123456</p>
      </div>
    </Card>
  </div>
);

}

