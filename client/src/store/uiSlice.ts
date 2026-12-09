import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Lang } from '../types';

const saved = localStorage.getItem('lang');
const initial: Lang = saved === 'de' || saved === 'en' ? saved : navigator.language.startsWith('de') ? 'de' : 'en';

const uiSlice = createSlice({
  name: 'ui',
  initialState: { lang: initial, sidebarOpen: false },
  reducers: {
    setLang(state, a: PayloadAction<Lang>) {
      state.lang = a.payload;
      localStorage.setItem('lang', a.payload);
    },
    setSidebar(state, a: PayloadAction<boolean>) { state.sidebarOpen = a.payload; },
  },
});

export const { setLang, setSidebar } = uiSlice.actions;
export default uiSlice.reducer;
