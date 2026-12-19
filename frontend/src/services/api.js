// All requests that change applications are here.
async function request(path, method = 'GET', body) {
  const res = await fetch(`/api${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export const getApplications = (userId) => request(`/applications?userId=${encodeURIComponent(userId)}`);
export const createApplication = (data) => request('/applications', 'POST', data);
export const patchApplication = (id, data) => request(`/applications/${id}`, 'PATCH', data);
export const removeApplication = (id) => request(`/applications/${id}`, 'DELETE');
