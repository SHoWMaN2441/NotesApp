'use client';

import { useEffect, useState } from 'react';
import { getNotes, getTrash, getRecent, clearTrash } from '../services/api';
import { getUser } from '../services/auth';

import NoteCard from './NoteCard';

import { DndContext, closestCenter } from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';

import { toast } from 'sonner';

export default function NoteList({ search, filter, refresh, reload }: any) {
  const [notes, setNotes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const loadNotes = async () => {
    try {
      setLoading(true);

      const user = await getUser();
      if (!user) return;

      let data: any = [];

      if (filter === 'trash') {
        data = await getTrash({ userId: user.id });
      } else if (filter === 'recent') {
        data = await getRecent({ userId: user.id });
      } else if (filter === 'archived') {
        data = await getNotes({
          search,
          archived: 'true',
          userId: user.id,
        });
      } else {
        data = await getNotes({
          search,
          archived: 'false',
          userId: user.id,
        });
      }

      let finalData: any[] = [];

      if (Array.isArray(data)) finalData = data;
      else if (Array.isArray(data?.notes)) finalData = data.notes;
      else if (Array.isArray(data?.data)) finalData = data.data;

      setNotes(finalData);
    } catch (error) {
      console.error('Error loading notes:', error);
      setNotes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, [search, filter, refresh]);

  const handleDragEnd = (e: any) => {
    const { active, over } = e;
    if (!over) return;

    if (active.id !== over.id) {
      const oldIndex = notes.findIndex((n) => n._id === active.id);
      const newIndex = notes.findIndex((n) => n._id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        setNotes(arrayMove(notes, oldIndex, newIndex));
      }
    }
  };

  const handleClearTrash = async () => {
    const user = await getUser();
    if (!user) return;

    const confirmDelete = confirm('Clear all trash?');
    if (!confirmDelete) return;

    await clearTrash({ userId: user.id });

    toast.success('Trash cleared');
    reload();
  };

  return (
    <div className="mt-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold capitalize">{filter} Notes</h2>

        {filter === 'trash' && (
          <button
            onClick={handleClearTrash}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition cursor-pointer"
          >
            🗑 Clear Trash
          </button>
        )}
      </div>

      {loading ? (
        <div className="text-center py-10 text-gray-400">Loading notes...</div>
      ) : notes.length === 0 ? (
        <div className="text-center py-10 text-gray-400">No notes found</div>
      ) : (
        <DndContext
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={notes.map((n) => n._id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {notes.map((note) => (
                <NoteCard
                  key={note._id}
                  note={note}
                  reload={reload}
                  isTrash={filter === 'trash'}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
}
