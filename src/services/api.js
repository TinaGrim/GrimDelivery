// TODO: write one function that all other services use, for example request(path, options).
// It must:
//  - add the base address from import.meta.env.VITE_API_URL
//  - send and read JSON
//  - not read a body when the status is 204
//  - throw an Error with the API's "error" message when the status is 400 or more
