const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function checkEmail(email) {
  if (!email) return "Enter your email address.";
  if (!EMAIL.test(email))
    return "That email doesn't look right. Check it and try again.";
  return null;
}

/** Returns `{ field: message }` for every invalid field (empty when valid). */
export function validateLogin({ email, password }) {
  const errors = {};
  const emailError = checkEmail(email);
  if (emailError) errors.email = emailError;
  if (!password) errors.password = "Enter your password.";
  return errors;
}

export function validateSignup({ name, email, password }) {
  const errors = {};
  if (!name) errors.name = "Tell us what to call you.";
  else if (name.length < 2) errors.name = "Your name needs at least 2 letters.";
  const emailError = checkEmail(email);
  if (emailError) errors.email = emailError;
  if (!password) errors.password = "Choose a password.";
  else if (password.length < 8) errors.password = "Use at least 8 characters.";
  return errors;
}

/** Stand-in for a network round trip, so pending states are visible. */
export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
