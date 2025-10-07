
import React from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import InputField from "./shared/InputField";
import ReviewFields from "../constants/reviewFields";

interface ReviewFormData {
  review: string;
}

interface ReviewProps {
  onSubmit: (data: ReviewFormData) => void;
}

const ReviewForm: React.FC<ReviewProps> = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReviewFormData>();

  const submitHandler: SubmitHandler<ReviewFormData> = (data) => {
    onSubmit(data);
    reset();
  };

  const fields = ReviewFields(register, errors);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-gray-50 rounded-2xl p-8 shadow-lg">
        <form
          onSubmit={handleSubmit(submitHandler)}
          className="space-y-6"
        >
          {fields.map((field) => (
            <div key={field.label}>
              <InputField {...field} />
            </div>
          ))}

          <div className="flex justify-center mt-8">
            <button
              type="submit"
              className="w-full rounded-md bg-indigo-600 px-6 py-4 text-lg font-semibold text-white shadow hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 transition-colors duration-200"
            >
              Submit Review
            </button>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Thank you for taking the time to provide your feedback.
        </p>
      </div>
    </div>
  );
};

export default ReviewForm;
