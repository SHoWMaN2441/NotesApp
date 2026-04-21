'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import EditModal from './EditModal';

import {
  deleteNote,
  togglePin,
  archiveNote,
  duplicateNote,
  updateNote,
  restoreNote,
} from '../services/api';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function NoteCard({ note, reload, isTrash }: any) {
  const handle = async (fn: any, msg: string) => {
    try {
      await fn(note._id);
      reload();

      toast.success(msg, {
        description: note.title,
      });
    } catch (e) {
      toast.error('Error', {
        description: 'Something went wrong',
      });
    }
  };
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03 }}
      className="h-full"
    >
      <Card className="h-75 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition duration-200">
        <CardContent className="p-4 flex flex-col h-full">
          <div className="mb-2">
            <img
              src={note.image || '/default-note.png'}
              alt="Note"
              className="w-full h-32 object-cover rounded-lg mb-2"
            />
          </div>

          <div className="flex-1 overflow-hidden">
            <h2 className="font-bold text-lg line-clamp-1">{note.title}</h2>

            <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
              {note.content}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <Button
              size="sm"
              variant="secondary"
              className="cursor-pointer"
              onClick={() => handle(togglePin, 'Pin toggled')}
            >
              📌
            </Button>

            <Button
              size="sm"
              variant="secondary"
              className="cursor-pointer"
              onClick={() =>
                handle(archiveNote, note.isArchived ? 'Unarchived' : 'Archived')
              }
            >
              {note.isArchived ? '♻️' : '🗃'}
            </Button>

            <Button
              size="sm"
              variant="secondary"
              className="cursor-pointer"
              onClick={() => handle(duplicateNote, 'Duplicated')}
            >
              📄
            </Button>

            <Button
              size="sm"
              variant="destructive"
              className="cursor-pointer"
              onClick={() => handle(deleteNote, 'Moved to trash')}
            >
              🗑
            </Button>

            <Button
              size="sm"
              variant="outline"
              className="cursor-pointer"
              onClick={() => setOpen(true)}
            >
              ✏️
            </Button>

            {isTrash ? (
              <Button
                size="sm"
                variant="secondary"
                className="cursor-pointer"
                onClick={async () => {
                  await restoreNote(note._id);
                  reload();
                  toast.success('Restored');
                }}
              >
                ♻️ Restore
              </Button>
            ) : (
              <>{/* oldingi buttonlar */}</>
            )}
          </div>
        </CardContent>
        <EditModal open={open} setOpen={setOpen} note={note} reload={reload} />
      </Card>
    </motion.div>
  );
}
