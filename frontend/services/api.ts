const API = 'notesapp-production-31bc.up.railway.app';

const handleResponse = async (res: Response) => {
  if (!res.ok) {
    const text = await res.text();
    console.error('API Error:', text);
    throw new Error(text);
  }
  return res.json();
};

export const getNotes = async (params: any = {}) => {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API}?${query}`);
  return handleResponse(res);
};

export const createNote = async (data: any) => {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  return handleResponse(res);
};

export const deleteNote = async (id: string) => {
  const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
  return handleResponse(res);
};

export const togglePin = async (id: string) => {
  const res = await fetch(`${API}/pin/${id}`, { method: 'PATCH' });
  return handleResponse(res);
};

export const archiveNote = async (id: string) => {
  const res = await fetch(`${API}/archive/${id}`, { method: 'PATCH' });
  return handleResponse(res);
};

export const duplicateNote = async (id: string) => {
  const res = await fetch(`${API}/duplicate/${id}`, { method: 'POST' });
  return handleResponse(res);
};

export const updateNote = async (id: string, data: any) => {
  const res = await fetch(`${API}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  return handleResponse(res);
};

export const getTrash = async (params: any = {}) => {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API}/trash?${query}`);
  return handleResponse(res);
};

export const restoreNote = async (id: string) => {
  const res = await fetch(`${API}/restore/${id}`, {
    method: 'PATCH',
  });
  return handleResponse(res);
};

export const clearTrash = async (params: any = {}) => {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API}/trash/clear?${query}`, {
    method: 'DELETE',
  });
  return handleResponse(res);
};

export const getRecent = async (params: any = {}) => {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API}/recent?${query}`);
  return handleResponse(res);
};
