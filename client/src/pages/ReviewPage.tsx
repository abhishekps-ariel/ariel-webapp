import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import ReviewForm from "../components/ReviewForm";
import Cards from "../components/Cards";
import ENDPOINTS from "../constants/apiConstants";
import { useAuth } from "../contexts/AuthContext";

export interface ReviewUser {
  _id: string;   // ✅ every user in your DB should have this
  name?: string;
  username?: string;
  email?: string;
  company?: string;
}

export interface ReviewType {
  _id?: string;
  user?: ReviewUser;
  review: string;
}

interface StateType {
  reviews: ReviewType[];
  currentPage: number;
  totalPages: number;
  searchTerm: string;
}

const ReviewPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [state, setState] = useState<StateType>({
    reviews: [],
    currentPage: 1,
    totalPages: 1,
    searchTerm: "",
  });

  const reviewsPerPage = 3;

  const fetchReviews = async (page = 1, search = "") => {
    try {
      const res = await axiosInstance.get(
        ENDPOINTS.GET_REVIEWS(page, reviewsPerPage, search)
      );
      const { reviews, currentPage, totalPages } = res.data;

      setState((prev) => ({
        ...prev,
        reviews,
        currentPage,
        totalPages,
      }));
    } catch (err) {
      console.error("Error fetching reviews:", err);
    }
  };

  useEffect(() => {
    fetchReviews(state.currentPage, state.searchTerm);
  }, [state.currentPage, state.searchTerm]);

  const handleAddReview = async (review: ReviewType) => {
    try {
      await axiosInstance.post(ENDPOINTS.ADD_REVIEW, review);
      fetchReviews(state.currentPage, state.searchTerm);
    } catch (err) {
      console.error("Error adding review:", err);
    }
  };

  const handleDeleteReview = async (id: string) => {
    try {
      await axiosInstance.delete(ENDPOINTS.DELETE_REVIEW(id));
      fetchReviews(state.currentPage, state.searchTerm);
    } catch (err) {
      console.error("Error deleting review:", err);
    }
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative isolate px-6 lg:px-8">
        <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-47 text-center">
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-7xl">
            Customer Reviews
          </h1>
          <p className="mt-6 text-lg text-gray-600 sm:text-xl">
            Share your experience with Ariel Software Solutions and read what our clients have to say about our services.
          </p>
        </div>
      </div>

      {/* Review Form Section */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Share Your Experience</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Help others by sharing your experience with our services. Your feedback helps us improve and grow.
          </p>
        </div>
        
        {isAuthenticated ? (
          <ReviewForm onSubmit={handleAddReview} />
        ) : (
          <div className="max-w-2xl mx-auto">
            <div className="bg-gray-50 rounded-2xl p-8 shadow-lg text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 mb-6">
                <svg className="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Sign in to share your review</h3>
              <p className="text-gray-600 mb-6">
                Join our community of clients and share your experience with Ariel Software Solutions. 
                Your feedback helps others make informed decisions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                >
                  Create Account
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Reviews Section */}
      <div className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Real feedback from real clients who have experienced our services and solutions.
            </p>
          </div>

          <Cards
            reviews={state.reviews}
            currentPage={state.currentPage}
            totalPages={state.totalPages}
            onDelete={handleDeleteReview}
            setCurrentPage={(page) =>
              setState((prev) => ({ ...prev, currentPage: page }))
            }
          />
        </div>
      </div>
    </div>
  );
};

export default ReviewPage;
