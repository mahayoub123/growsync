import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api } from '../api';
import type { User } from '../types';

interface AuthResponse { token: string; user: User }
interface AuthState { user: User | null; token: string | null; ready: boolean; loading: boolean; error: string | null }

const token = localStorage.getItem('token');
const initialState: AuthState = { user: null, token, ready: !token, loading: false, error: null };

export const login = createAsyncThunk('auth/login', (b: { email: string; password: string }) =>
  api<AuthResponse>('/auth/login', { method: 'POST', body: b }));
export const signup = createAsyncThunk('auth/signup', (b: { name: string; email: string; password: string }) =>
  api<AuthResponse>('/auth/signup', { method: 'POST', body: b }));
export const fetchMe = createAsyncThunk('auth/me', () => api<{ user: User }>('/me'));
export const updateName = createAsyncThunk('auth/updateName', (name: string) =>
  api<{ user: User }>('/me', { method: 'PATCH', body: { name } }));

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      localStorage.removeItem('token');
      state.user = null;
      state.token = null;
    },
    clearError(state) { state.error = null; },
  },
  extraReducers: (b) => {
    for (const thunk of [login, signup]) {
      b.addCase(thunk.pending, (s) => { s.loading = true; s.error = null; });
      b.addCase(thunk.fulfilled, (s, a) => {
        s.loading = false;
        s.user = a.payload.user;
        s.token = a.payload.token;
        localStorage.setItem('token', a.payload.token);
      });
      b.addCase(thunk.rejected, (s, a) => { s.loading = false; s.error = a.error.message ?? 'network'; });
    }
    b.addCase(fetchMe.fulfilled, (s, a) => { s.user = a.payload.user; s.ready = true; });
    b.addCase(fetchMe.rejected, (s) => {
      localStorage.removeItem('token');
      s.token = null; s.user = null; s.ready = true;
    });
    b.addCase(updateName.fulfilled, (s, a) => { s.user = a.payload.user; });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
