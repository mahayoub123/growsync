import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api } from '../api';
import type { Dashboard, Meeting, Member, Status, Task } from '../types';

interface DataState { tasks: Task[]; team: Member[]; meetings: Meeting[]; dashboard: Dashboard | null; loaded: boolean }
const initialState: DataState = { tasks: [], team: [], meetings: [], dashboard: null, loaded: false };

export const loadDashboard = createAsyncThunk('data/dashboard', () => api<Dashboard>('/dashboard'));
export const loadAll = createAsyncThunk('data/all', async () => {
  const [dashboard, tasks, team, meetings] = await Promise.all([
    api<Dashboard>('/dashboard'), api<Task[]>('/tasks'), api<Member[]>('/team'), api<Meeting[]>('/meetings'),
  ]);
  return { dashboard, tasks, team, meetings };
});
export const addTask = createAsyncThunk('data/addTask', async (b: { title: string; status: Status; due?: string }, { dispatch }) => {
  const task = await api<Task>('/tasks', { method: 'POST', body: b });
  dispatch(loadDashboard());
  return task;
});
export const setTaskStatus = createAsyncThunk('data/setTaskStatus', async (b: { id: string; status: Status }, { dispatch }) => {
  const task = await api<Task>(`/tasks/${b.id}`, { method: 'PATCH', body: { status: b.status } });
  dispatch(loadDashboard());
  return task;
});
export const removeTask = createAsyncThunk('data/removeTask', async (id: string, { dispatch }) => {
  await api(`/tasks/${id}`, { method: 'DELETE' });
  dispatch(loadDashboard());
  return id;
});
export const importTasks = createAsyncThunk('data/importTasks', async (tasks: unknown[], { dispatch }) => {
  const r = await api<{ imported: number }>('/tasks/import', { method: 'POST', body: { tasks } });
  await dispatch(loadAll());
  return r.imported;
});
export const addMember = createAsyncThunk('data/addMember', (b: { name: string; role: string; task: string }) =>
  api<Member>('/team', { method: 'POST', body: b }));
export const removeMember = createAsyncThunk('data/removeMember', async (id: string) => {
  await api(`/team/${id}`, { method: 'DELETE' });
  return id;
});

const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: { reset: () => initialState },
  extraReducers: (b) => {
    b.addCase(loadAll.fulfilled, (_s, a) => ({ ...a.payload, loaded: true }));
    b.addCase(loadDashboard.fulfilled, (s, a) => { s.dashboard = a.payload; });
    b.addCase(addTask.fulfilled, (s, a) => { s.tasks.push(a.payload); });
    b.addCase(setTaskStatus.fulfilled, (s, a) => { s.tasks = s.tasks.map((t) => (t.id === a.payload.id ? a.payload : t)); });
    b.addCase(removeTask.fulfilled, (s, a) => { s.tasks = s.tasks.filter((t) => t.id !== a.payload); });
    b.addCase(addMember.fulfilled, (s, a) => { s.team.push(a.payload); });
    b.addCase(removeMember.fulfilled, (s, a) => { s.team = s.team.filter((m) => m.id !== a.payload); });
  },
});

export const { reset } = dataSlice.actions;
export default dataSlice.reducer;
