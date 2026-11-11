const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MOBILE_DIGITS_REGEX = /^[6-9]\d{9}$/;

export function normalizeMobile(mobile = '') {
  const digits = mobile.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidEmail(email = '') {
  return EMAIL_REGEX.test(email.trim());
}

export function isValidMobile(mobile = '') {
  const normalized = normalizeMobile(mobile);
  return MOBILE_DIGITS_REGEX.test(normalized) || (normalized.length >= 10 && normalized.length <= 13);
}

export function validateLoginForm({ email = '', password = '' }) {
  const errors = {};
  if (!email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateRegisterForm({
  name = '',
  email = '',
  mobile = '',
  password = '',
  confirmPassword = '',
}) {
  const errors = {};

  if (!name.trim()) {
    errors.name = 'Full name is required.';
  } else if (name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters long.';
  }

  if (!email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!mobile.trim()) {
    errors.mobile = 'Mobile number is required.';
  } else if (!isValidMobile(mobile)) {
    errors.mobile = 'Please enter a valid 10-digit mobile number.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (confirmPassword !== password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateContactForm({
  name = '',
  email = '',
  mobile = '',
  subject = '',
  message = '',
}) {
  const errors = {};

  if (!name.trim()) {
    errors.name = 'Your full name is required.';
  } else if (name.trim().length < 2) {
    errors.name = 'Please enter at least 2 characters.';
  }

  if (!email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!mobile.trim()) {
    errors.mobile = 'Mobile number is required.';
  } else if (!isValidMobile(mobile)) {
    errors.mobile = 'Please enter a valid 10-digit mobile number.';
  }

  if (!subject.trim()) {
    errors.subject = 'Please specify a subject for your inquiry.';
  } else if (subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!message.trim()) {
    errors.message = 'Please enter your message or inquiry details.';
  } else if (message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateCarForm(values) {
  const errors = {};
  const currentYear = new Date().getFullYear() + 1;

  if (!values.brand?.trim()) errors.brand = 'Brand is required.';
  if (!values.model?.trim()) errors.model = 'Model is required.';

  const yearNum = Number(values.year);
  if (!values.year || !Number.isInteger(yearNum) || yearNum < 1995 || yearNum > currentYear) {
    errors.year = `Enter a valid year between 1995 and ${currentYear}.`;
  }

  const priceNum = Number(values.price);
  if (!values.price || Number.isNaN(priceNum) || priceNum < 100000) {
    errors.price = 'Price must be at least ₹1,00,000.';
  }

  if (!values.fuelType?.trim()) errors.fuelType = 'Fuel type is required.';
  if (!values.transmission?.trim()) errors.transmission = 'Transmission is required.';
  if (!values.mileage?.trim()) errors.mileage = 'Mileage / range is required.';
  if (!values.engine?.trim()) errors.engine = 'Engine specification is required.';

  const seatsNum = Number(values.seatingCapacity);
  if (!values.seatingCapacity || Number.isNaN(seatsNum) || seatsNum < 2 || seatsNum > 9) {
    errors.seatingCapacity = 'Seating capacity must be between 2 and 9.';
  }

  if (!values.image?.trim()) errors.image = 'Vehicle image path is required.';
  if (!values.description?.trim() || values.description.trim().length < 15) {
    errors.description = 'Description must be at least 15 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

