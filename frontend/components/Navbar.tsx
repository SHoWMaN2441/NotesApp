'use client';

import { useEffect, useState } from 'react';
import { getUser, signOut } from '../services/auth';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default function Navbar() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const loadUser = async () => {
      const u = await getUser();
      setUser(u);
    };

    loadUser();
  }, []);

  const handleLogout = async () => {
    await signOut();
    router.push('/login');
  };

  return (
    <div className="flex justify-between items-center p-4 border-b bg-white dark:bg-gray-900 shadow-sm">
      <h1 className="font-bold text-lg">📒 Notes App</h1>

      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500">{user?.email}</span>

        <Button
          variant="destructive"
          onClick={handleLogout}
          className="cursor-pointer"
        >
          Logout
        </Button>
      </div>
    </div>
  );
}
