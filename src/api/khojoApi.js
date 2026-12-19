const request = async (path, options = {}) => {
  const token = localStorage.getItem('khojo_jwt') || '';
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    ...options
  };

  let res;
  try {
    res = await fetch(`http://localhost:5000/api${path}`, config);
  } catch {
    res = await fetch(`http://10.0.2.2:5000/api${path}`, config);
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `HTTP ${res.status}`);
  }
  return res.json();
};

export const khojoApi = {
  login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  getMyProfile: () => request('/users/me'),
  updateMyProfile: (payload) => request('/users/me', { method: 'PATCH', body: JSON.stringify(payload) }),
  getSmartMatches: () => request('/users/matches'),

  getFeed: () => request('/posts'),
  createPost: (payload) => request('/posts', { method: 'POST', body: JSON.stringify(payload) }),
  toggleLikePost: (postId) => request(`/posts/${postId}/like`, { method: 'POST' }),

  getSquadsAndPolls: () => request('/squads'),
  createSquad: (payload) => request('/squads', { method: 'POST', body: JSON.stringify(payload) }),
  createPoll: (payload) => request('/squads/polls', { method: 'POST', body: JSON.stringify(payload) }),
  votePoll: (pollId, optionId) =>
    request(`/squads/polls/${pollId}/vote`, { method: 'POST', body: JSON.stringify({ option_id: optionId }) }),

  getChallenges: () => request('/challenges'),
  createChallenge: (payload) => request('/challenges', { method: 'POST', body: JSON.stringify(payload) }),
  joinChallenge: (challengeId) => request(`/challenges/${challengeId}/join`, { method: 'POST' }),

  getTrips: () => request('/trips'),
  createTrip: (payload) => request('/trips', { method: 'POST', body: JSON.stringify(payload) }),
  checkoutTrip: (tripId, payload) =>
    request(`/trips/${tripId}/checkout`, { method: 'POST', body: JSON.stringify(payload) }),

  getWallet: () => request('/wallet'),
  topUpCoins: (coins, inr_paid) =>
    request('/wallet/topup', { method: 'POST', body: JSON.stringify({ coins, inr_paid }) })
};
