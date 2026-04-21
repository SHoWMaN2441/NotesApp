'use client';

import { Button } from '@/components/ui/button';

export default function Sidebar({ setFilter, filter }: any) {
  const item = (name: string, icon: string) => (
    <Button
      variant={filter === name ? 'default' : 'ghost'}
      className="justify-start w-full cursor-pointer"
      onClick={() => setFilter(name)}
    >
      {icon} {name}
    </Button>
  );

  return (
    <div className="w-64 h-screen border-r bg-white dark:bg-gray-900 p-5 space-y-4">
      <h2 className="text-xl font-bold">📒 Notes</h2>

      {item('all', '📄')}
      {item('recent', '🕒')}
      {item('archived', '🗃')}
      {item('trash', '🗑')}
    </div>
  );
}
