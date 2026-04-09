import { v4 as uuidv4 } from 'uuid';

const API_BASE_URL = '/api/v1';

const getGuestId = () => {
  let guestId = localStorage.getItem('guestId');
  if (!guestId) {
    guestId = uuidv4();
    localStorage.setItem('guestId', guestId);
  }
  return guestId;
};

const getHeaders = () => ({
  'Content-Type': 'application/json',
  'x-guest-id': getGuestId(),
});

export const api = {
  async initPlayer() {
    const response = await fetch(`${API_BASE_URL}/player/init`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ guestId: getGuestId() }),
    });
    return response.json();
  },

  async getLevels() {
    const response = await fetch(`${API_BASE_URL}/levels`, {
      headers: getHeaders(),
    });
    return response.json();
  },

  async getProgress() {
    const response = await fetch(`${API_BASE_URL}/progress/${getGuestId()}`, {
      headers: getHeaders(),
    });
    return response.json();
  },

  async updateProgress(levelId: number, score: number, stars: number, completed: boolean) {
    const response = await fetch(`${API_BASE_URL}/progress/update`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        guestId: getGuestId(),
        levelId,
        score,
        stars,
        completed,
      }),
    });
    return response.json();
  },

  async startSession(levelId: number) {
    const response = await fetch(`${API_BASE_URL}/session/start`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        guestId: getGuestId(),
        levelId,
      }),
    });
    return response.json();
  },

  async endSession(sessionId: string, score: number, movesUsed: number, completed: boolean) {
    const response = await fetch(`${API_BASE_URL}/session/end`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        sessionId,
        score,
        movesUsed,
        completed,
      }),
    });
    return response.json();
  },

  async getGlobalLeaderboard() {
    const response = await fetch(`${API_BASE_URL}/leaderboard/global`, {
      headers: getHeaders(),
    });
    return response.json();
  },

  async getLevelLeaderboard(levelId: number) {
    const response = await fetch(`${API_BASE_URL}/leaderboard/level/${levelId}`, {
      headers: getHeaders(),
    });
    return response.json();
  },
};
