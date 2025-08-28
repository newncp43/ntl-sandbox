'use client'
import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {signIn} from 'next-auth/react'
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';

function Login() {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  const [email, setEmail] = useState('')

//   const { data: session } = useSession();
//   useEffect(() => {
//     if (session) {
//       router.replace('/agentdashboard')
//     }
//   }, [session, router])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    try {
      const res = await signIn('credentials', {
        redirect: false,
        email,
        password,
      })

      if (res?.error) {
        setError(res.error)
      } else {
        router.replace('agentdashboard')
      }
     
    } catch (error) {
      console.error('Login error:', error)
      setError('An unexpected error occurred. Please try again.')
    } 
  }


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 flex items-center justify-center p-4">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 border-4 border-blue-400/20 rounded-full"></div>
        <div className="absolute -top-20 -left-20 w-60 h-60 border-4 border-blue-300/20 rounded-full"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 border-4 border-blue-400/20 rounded-full"></div>
        <div className="absolute -bottom-20 -right-20 w-60 h-60 border-4 border-blue-300/20 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-4 border-blue-300/10 rounded-full"></div>
      </div>

      {/* Login Form */}
      <div className="relative z-10 bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800 tracking-wide">
            TELESALES
          </h1>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Error Message */}
            {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}
          {/* Username Field */}
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-600 mb-2">
              ชื่อผู้ใช้งาน
            </label>
            <input
              type="text"
              onChange={(e) => setEmail(e.target.value)}
              id="username"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="กรุณาใส่ชื่อผู้ใช้งาน"
              required
            />
          </div>

          {/* Password Field */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-600 mb-2">
              รหัสผ่าน
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-10"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded-md transition duration-200 ease-in-out transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center"
          >
            เข้าสู่ระบบ
          </button>
        </form>

        {/* Footer Text */}
        <div className="text-center mt-6">
          <p className="text-xs text-gray-500">
            หากคุณลืมรหัสผ่าน กรุณาติดต่อ IT Help Desk โทร 02-762-7878 
          </p>
          {/* <p className="text-xs text-gray-500 mt-2">
            หากคุณยังไม่มีบัญชีผู้ใช้งาน กรุณา <a href="/register" className="text-blue-600 hover:underline">สมัครสมาชิก</a>
          </p> */}
        </div>
      </div>
    </div>
  )
}

export default Login