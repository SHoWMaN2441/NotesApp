'use client';

import { useState, useEffect } from 'react';
import { updateNote } from '../services/api';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

import { toast } from 'sonner';

export default function EditModal({ open, setOpen, note, reload }: any) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    }
  }, [note]);

  const handleSave = async () => {
    try {
      await updateNote(note._id, { title, content });

      toast.success('Note updated');

      reload();
      setOpen(false);
    } catch {
      toast.error('Error updating note');
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="space-y-4">
        <DialogHeader>
          <DialogTitle>Edit Note</DialogTitle>
        </DialogHeader>

        <Input value={title} onChange={(e) => setTitle(e.target.value)} />

        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <div className="flex justify-end gap-2">
          <Button
            variant="ghost"
            onClick={() => setOpen(false)}
            className="cursor-pointer"
          >
            Cancel
          </Button>

          <Button onClick={handleSave} className="cursor-pointer">
            Save
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
