'use client';

import { useState } from 'react';
import { createNote } from '../services/api';
import { uploadImage } from '../services/upload';
import { getUser } from '../services/auth';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

export default function NoteForm({ refresh }: any) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!title) return;

    setLoading(true);

    try {
      const user = await getUser();
      if (!user) return;

      let imageUrl = '';
      if (file) imageUrl = await uploadImage(file);

      await createNote({
        title,
        content,
        image: imageUrl,
        userId: user.id,
      });

      setTitle('');
      setContent('');
      setFile(null);
      refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-5 space-y-4 border">
      <h2 className="font-semibold text-lg">Create Note</h2>

      <Input
        placeholder="Title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <Textarea
        placeholder="Write something..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="min-h-25"
      />

      <input
        type="file"
        className="text-sm cursor-pointer"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />

      <Button onClick={submit} className="w-full cursor-pointer">
        {loading ? 'Adding...' : 'Add Note'}
      </Button>
    </div>
  );
}
