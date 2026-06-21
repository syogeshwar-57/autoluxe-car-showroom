export const enquiryInitialState = {
  name: "",
  email: "",
  phone: "",
  carInterest: "",
  message: "",
  errors: {},
  submitted: false,
  submitting: false,
};

export const enquiryReducer = (state, action) => {
  switch (action.type) {
    case "SET_FIELD":
      return { ...state, [action.field]: action.value, errors: { ...state.errors, [action.field]: "" } };
    case "SET_ERRORS":
      return { ...state, errors: action.errors };
    case "SET_SUBMITTING":
      return { ...state, submitting: action.value };
    case "SET_SUBMITTED":
      return { ...state, submitted: true, submitting: false };
    case "RESET":
      return enquiryInitialState;
    default:
      return state;
  }
};

export const validateEnquiry = (state) => {
  const errors = {};
  if (!state.name.trim()) errors.name = "Name is required";
  if (!state.email.trim()) errors.email = "Email is required";
  else if (!/\S+@\S+\.\S+/.test(state.email)) errors.email = "Enter a valid email";
  if (!state.phone.trim()) errors.phone = "Phone is required";
  else if (!/^[6-9]\d{9}$/.test(state.phone)) errors.phone = "Enter a valid 10-digit mobile number";
  if (!state.message.trim()) errors.message = "Message is required";
  return errors;
};
