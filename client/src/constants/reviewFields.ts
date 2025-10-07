import { UseFormRegisterReturn, FieldError } from "react-hook-form";

export interface ReviewField {
  label: string;
  type?: string;
  placeholder?: string;
  register: UseFormRegisterReturn;
  error?: FieldError;
  rows?: number;
}

const getReviewFields = (register: any, errors: any) => [
  {
    label: "Review",
    placeholder: "Write your review...",
    rows: 5,
    register: register("review", {
      required: "Review is required",
      minLength: { value: 10, message: "Review must be at least 10 characters" },
      maxLength: { value: 500, message: "Review cannot exceed 500 characters" },
    }),
    error: errors.review,
    className: "md:col-span-3",
  },
];

export default getReviewFields;

