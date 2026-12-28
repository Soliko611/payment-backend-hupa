// Accounts may register with an email address; never expose it to other users.
export function maskEmail(username) {
  const at = username.lastIndexOf('@');
  if (at === -1) {
    return username;
  }
  return `${username.slice(0, Math.min(2, at - 1))}***${username.slice(at)}`;
}
