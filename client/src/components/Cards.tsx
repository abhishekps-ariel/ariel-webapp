import React, { useState } from "react";
import type { ReviewType } from "../pages/ReviewPage";
import ConfirmModal from "./shared/ConfirmDelete";
import { useAuth } from "../contexts/AuthContext"; // ✅ import AuthContext

interface CardsProps {
  reviews: ReviewType[];
  currentPage: number;
  totalPages: number;
  onDelete: (id: string) => void;
  setCurrentPage: (page: number) => void;
}

const Cards: React.FC<CardsProps> = ({
  reviews,
  currentPage,
  totalPages,
  onDelete,
  setCurrentPage,
}) => {
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  // ✅ get current user from context
  const { user } = useAuth(); // make sure your AuthContext provides { user }

  const handlePrev = () => setCurrentPage(currentPage - 1);
  const handleNext = () => setCurrentPage(currentPage + 1);

  return (
    <div className="max-w-7xl mx-auto">
      {reviews.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No reviews yet
          </h3>
          <p className="text-gray-600">
            Be the first to share your experience with Ariel Software Solutions!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review._id}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 relative"
            >
              
              {review.user?._id === user?._id && (
                <button
                  onClick={() => setDeleteTarget(review._id || null)}
                  className="absolute top-4 right-4 w-8 h-8 bg-red-100 hover:bg-red-200 text-red-600 rounded-full flex items-center justify-center transition-colors duration-200"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              )}

              {/* Review Content */}
              <div className="mb-6">
                <blockquote className="text-gray-700 text-lg leading-relaxed">
                  "{review.review}"
                </blockquote>
              </div>

              {/* User Info */}
              <div className="flex items-center space-x-4 pt-6 border-t border-gray-100">
                <img
                  className="w-12 h-12 rounded-full"
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                    review.user?.name ||
                      review.user?.username ||
                      "A"
                  )}&background=6366f1&color=fff`}
                  alt={
                    review.user?.name || review.user?.username || "Anonymous"
                  }
                />
                <div>
                  <h4 className="font-semibold text-gray-900">
                    {review.user?.name ||
                      review.user?.username ||
                      "Anonymous"}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {review.user?.company || "Client"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {reviews.length > 0 && (
        <div className="flex justify-center items-center mt-12 space-x-4">
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            className="px-6 py-3 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold hover:border-indigo-600 hover:text-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            Previous
          </button>

          <div className="flex items-center space-x-2">
            <span className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-semibold">
              {currentPage}
            </span>
            <span className="text-gray-600">of</span>
            <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold">
              {totalPages}
            </span>
          </div>

          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className="px-6 py-3 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold hover:border-indigo-600 hover:text-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            Next
          </button>
        </div>
      )}

      {/* Confirm Modal */}
      <ConfirmModal
        isOpen={!!deleteTarget}
        title="Delete Review"
        message="Are you sure you want to delete this review? This action cannot be undone."
        onConfirm={() => {
          if (deleteTarget) onDelete(deleteTarget);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default Cards;
