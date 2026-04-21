'use client';

import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import NoteForm from '../components/NoteForm';
import NoteList from '../components/NoteList';
import Navbar from '../components/Navbar';

import useDebounce from '../utils/useDebounce';
import { getUser } from '../services/auth';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [refresh, setRefresh] = useState(false);
  const [dark, setDark] = useState(false);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      const user = await getUser();

      if (!user) {
        router.push('/login');
      } else {
        setLoading(false);
      }
    };

    checkUser();
  }, []);

  const reload = () => setRefresh((prev) => !prev);

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [dark]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-lg">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white">
      <Sidebar setFilter={setFilter} filter={filter} />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <div className="p-6">
          <button
            onClick={() => setDark(!dark)}
            className="mb-4 px-3 py-1 border rounded cursor-pointer"
          >
            {dark ? '☀️ Light' : '🌙 Dark'}
          </button>

          <input
            className="border p-2 w-full mb-4 rounded"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <NoteForm refresh={reload} />

          <NoteList
            search={debouncedSearch}
            filter={filter}
            refresh={refresh}
            reload={reload}
          />
        </div>
      </div>
    </div>
  );
}
