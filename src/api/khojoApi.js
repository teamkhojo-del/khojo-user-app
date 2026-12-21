import { Capacitor, CapacitorHttp } from '@capacitor/core';

// ADB mode uses the developer's explicit port forward, including on a physical phone.
export const useAdb = () => globalThis.localStorage?.getItem('khojo_adb') === 'yes'
export const toggleAdb = () => localStorage.setItem('khojo_adb', useAdb() ? 'no' : 'yes')
const request = async (path, options = {}) => {
  const token = globalThis.localStorage?.getItem('khojo_jwt');
  const method = options.method || 'GET';
  const headers = { Accept: 'application/json', 'Content-Type': 'application/json',
    ...(token ? { Authorization: 'Bearer ' + token } : {}) };
  // Choose the host once. A failed response must never replay a write.
  if (Capacitor.getPlatform() === 'android') {
    const response = await CapacitorHttp.request({
      url: (useAdb() ? 'http://127.0.0.1:15000/api' : 'http://10.0.2.2:5000/api') + path,
      method, headers, disableRedirects:true,
      ...(options.body ? {data: JSON.parse(options.body)} : {}),
      connectTimeout: 6000, readTimeout: 20000
    });
    if (response.status < 200 || response.status >= 300) throw Error('HTTP ' + response.status);
    return typeof response.data === 'string' ? JSON.parse(response.data) : response.data;
  }
  const base = typeof window === 'undefined' ? 'http://127.0.0.1:5000/api' : '/api';
  const response = await fetch(base + path, {...options, headers, signal: AbortSignal.timeout(20000)});
  if (!response.ok) throw Error('HTTP ' + response.status);
  return response.json();
};

export const khojoApi = {
  health: () => request('/health'),
  addBucket: title => request('/users/me/bucket-list', {method:'POST',body:JSON.stringify({title})}),
  toggleBucket: id => request('/users/me/bucket-list/' + id, {method:'PATCH',body:'{}'}),
  updateTrip: (id,data) => request('/trips/' + id,{method:'PATCH',body:JSON.stringify(data)}),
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
