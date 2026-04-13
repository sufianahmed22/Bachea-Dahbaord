import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// ─── Base URL — points to your json-server ────────────────────────────────────
// Start json-server: npx json-server --watch db.json --port 3001
const API = 'http://localhost:3001';

// ─── GET /user ────────────────────────────────────────────────────────────────
export const fetchUser = createAsyncThunk('dashboard/fetchUser', async (_, { rejectWithValue }) => {
  try {
    const res = await axios.get(`${API}/user`);
    return res.data;
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || 'Failed to load user');
  }
});

// ─── GET /projects ────────────────────────────────────────────────────────────
export const fetchProjects = createAsyncThunk('dashboard/fetchProjects', async (_, { rejectWithValue }) => {
  try {
    const res = await axios.get(`${API}/projects`);
    return res.data;
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || 'Failed to load projects');
  }
});

// ─── GET /leaderboard ────────────────────────────────────────────────────────
export const fetchLeaderboard = createAsyncThunk('dashboard/fetchLeaderboard', async (_, { rejectWithValue }) => {
  try {
    const res = await axios.get(`${API}/leaderboard`);
    return res.data;
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || 'Failed to load leaderboard');
  }
});

// ─── POST /notes ──────────────────────────────────────────────────────────────
export const submitNote = createAsyncThunk('dashboard/submitNote', async (note, { rejectWithValue }) => {
  try {
    const payload = { ...note, timestamp: new Date().toISOString() };
    const res = await axios.post(`${API}/notes`, payload);
    return res.data;
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || 'Failed to submit note');
  }
});

// ─── Slice ────────────────────────────────────────────────────────────────────
const initialState = {
  user: { name: '', avatar: '', points: 0, xp: 0 },
  projects:    [],
  leaderboard: [],
  notes:       [],
  selectedProject: null,
  activeNav: 'dashboard',
  loading: { user: false, projects: false, leaderboard: false, submitNote: false },
  error:   { user: null,  projects: null,  leaderboard: null,  submitNote: null  },
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setSelectedProject: (state, action) => { state.selectedProject = action.payload; },
    clearSelectedProject: (state)       => { state.selectedProject = null; },
    setActiveNav:       (state, action) => { state.activeNav = action.payload; },
    clearNoteError:     (state)         => { state.error.submitNote = null; },
  },
  extraReducers: (builder) => {
    // fetchUser
    builder
      .addCase(fetchUser.pending,   (s) => { s.loading.user = true; s.error.user = null; })
      .addCase(fetchUser.fulfilled, (s, a) => { s.user = a.payload; s.loading.user = false; })
      .addCase(fetchUser.rejected,  (s, a) => { s.loading.user = false; s.error.user = a.payload; });

    // fetchProjects
    builder
      .addCase(fetchProjects.pending,   (s) => { s.loading.projects = true; s.error.projects = null; })
      .addCase(fetchProjects.fulfilled, (s, a) => { s.projects = a.payload; s.loading.projects = false; })
      .addCase(fetchProjects.rejected,  (s, a) => { s.loading.projects = false; s.error.projects = a.payload; });

    // fetchLeaderboard
    builder
      .addCase(fetchLeaderboard.pending,   (s) => { s.loading.leaderboard = true; s.error.leaderboard = null; })
      .addCase(fetchLeaderboard.fulfilled, (s, a) => { s.leaderboard = a.payload; s.loading.leaderboard = false; })
      .addCase(fetchLeaderboard.rejected,  (s, a) => { s.loading.leaderboard = false; s.error.leaderboard = a.payload; });

    // submitNote
    builder
      .addCase(submitNote.pending,   (s) => { s.loading.submitNote = true; s.error.submitNote = null; })
      .addCase(submitNote.fulfilled, (s, a) => { s.notes.push(a.payload); s.loading.submitNote = false; })
      .addCase(submitNote.rejected,  (s, a) => { s.loading.submitNote = false; s.error.submitNote = a.payload; });
  },
});

export const { setSelectedProject, clearSelectedProject, setActiveNav, clearNoteError } = dashboardSlice.actions;
export default dashboardSlice.reducer;