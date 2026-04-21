'use client';

import { useState } from 'react';
import { signIn, signInWithGoogle } from '@/services/auth';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    const { error } = await signIn(email, password);

    if (!error) {
      router.push('/');
    } else {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-100 to-gray-300 dark:from-gray-900 dark:to-black">
      <div className="w-full max-w-md p-6 rounded-2xl shadow-xl bg-white/80 dark:bg-gray-900/80 backdrop-blur border">
        <h2 className="text-2xl font-bold text-center mb-6">Welcome Back 👋</h2>

        <div className="space-y-4">
          <Input
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button onClick={handleLogin} className="w-full cursor-pointer">
            Login
          </Button>

          <div className="text-center text-sm text-gray-500">or</div>

          <Button
            variant="outline"
            onClick={signInWithGoogle}
            className="w-full cursor-pointer"
          >
            <img src="/image.png" alt="Google" className="w-5 h-5 mr-2" />
            Sign in with Google
          </Button>

          <p className="text-sm text-center text-gray-500">
            Don’t have an account?{' '}
            <span
              onClick={() => router.push('/register')}
              className="text-blue-500 cursor-pointer hover:underline"
            >
              Register
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
