import React from "react";
import { UseFormRegisterReturn, FieldError } from "react-hook-form";

interface InputFieldProps {
  label: string;
  type?: string;
  placeholder?: string;
  register: UseFormRegisterReturn;
  error?: FieldError;
  rows?: number;
  className?: string; 
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  type = "text",
  placeholder,
  register,
  error,
  rows = 0,
  className = "", 
  ...props
}) => {
  return (
    <div className="flex flex-col mb-6">
      <label className="mb-1 font-bold text-black">{label}</label>

       <textarea
          placeholder={placeholder}
          rows={rows}
          {...register}
          {...props}
          className={`w-full p-3 border rounded-lg shadow-sm transition resize-none focus:ring-2 focus:border-transparent 
            ${error ? "border-red-500" : "border"} ${className}`}
        />
      {error && <span className="text-red-500 text-sm mt-1">{error.message}</span>}
    </div>
  );
};
export default InputField;
