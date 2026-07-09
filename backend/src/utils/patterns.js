// Shared regex patterns — frontend (ValidateData.js) aur backend (auth.controller.js)
// dono isi file ke patterns use karein, taaki kabhi out-of-sync na ho.

export const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const passwordPattern = /^(?=.*[a-z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;
export const usernamePattern = /^[a-zA-Z0-9]{3,}$/;