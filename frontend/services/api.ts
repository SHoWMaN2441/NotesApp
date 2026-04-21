const API = 'http://localhost:5000/api/notes';

const handleResponse = async (res: Response) => {
  if (!res.ok) {
    const text = await res.text();
    console.error('API Error:', text);
    throw new Error(text);
  }
  return res.json();
};

// GET NOTES
export const getNotes = async (params: any = {}) => {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API}?${query}`);
  return handleResponse(res);
};

// CREATE
export const createNote = async (data: any) => {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  return handleResponse(res);
};

// DELETE
export const deleteNote = async (id: string) => {
  const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
  return handleResponse(res);
};

// PIN
export const togglePin = async (id: string) => {
  const res = await fetch(`${API}/pin/${id}`, { method: 'PATCH' });
  return handleResponse(res);
};

// ARCHIVE
export const archiveNote = async (id: string) => {
  const res = await fetch(`${API}/archive/${id}`, { method: 'PATCH' });
  return handleResponse(res);
};

// DUPLICATE
export const duplicateNote = async (id: string) => {
  const res = await fetch(`${API}/duplicate/${id}`, { method: 'POST' });
  return handleResponse(res);
};

// UPDATE
export const updateNote = async (id: string, data: any) => {
  const res = await fetch(`${API}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  return handleResponse(res);
};

// GET TRASH 🔥
export const getTrash = async (params: any = {}) => {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API}/trash?${query}`);
  return handleResponse(res);
};

// RESTORE
export const restoreNote = async (id: string) => {
  const res = await fetch(`${API}/restore/${id}`, {
    method: 'PATCH',
  });
  return handleResponse(res);
};

// CLEAR TRASH 🔥
export const clearTrash = async (params: any = {}) => {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API}/trash/clear?${query}`, {
    method: 'DELETE',
  });
  return handleResponse(res);
};

// GET RECENT 🔥
export const getRecent = async (params: any = {}) => {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API}/recent?${query}`);
  return handleResponse(res);
};
