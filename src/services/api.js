// TODO: write one function that all other services use, for example request(path, options).
// It must:
//  - add the base address from import.meta.env.VITE_API_URL
//  - send and read JSON
//  - not read a body when the status is 204
//  - throw an Error with the API's "error" message when the status is 400 or more
const BASE_URL = import.meta.env.VITE_API_URL

export async function request(path, options = {}) {
  const { body, headers: extraHeaders, ...rest } = options;
  const headers = new Headers(extraHeaders);

  headers.set('Accept', 'application/json');

  
  const response = await fetch(`${BASE_URL}${path}`, {
    ...rest,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body)
    
  })
  if (response.status === 204) return null;

  if (response.status >= 400) {
    const data = await response.json().catch(() => null)
    const error = new Error(data?.error ?? `request error with status ${response.status}`)
    error.status = response.status;
    throw error;
  }
  return response.json();
  
}

