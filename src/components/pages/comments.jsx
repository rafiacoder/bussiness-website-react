import React from 'react';

function Comments() {
  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8 bg-white">
      {/* Comment Form Header */}
      <h2 className="text-3xl font-bold text-gray-900 mb-2">
        Leave a Comment
      </h2>
      <p className="text-sm text-gray-500 mb-6">
        Your email address will not be published. Required fields are marked *
      </p>

      {/* Comment Text Area */}
      <div className="mb-4">
        <textarea
          className="w-full h-48 p-4 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Type here.."
        ></textarea>
      </div>

      {/* User Information Inputs */}
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <input
          type="text"
          className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Name*"
        />
        <input
          type="email"
          className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Email*"
        />
        <input
          type="text"
          className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Website"
        />
      </div>

      {/* Save Information Checkbox */}
      <div className="flex items-center mb-6">
        <input
          type="checkbox"
          id="save-info"
          className="h-4 w-4 text-blue-600 rounded"
        />
        <label htmlFor="save-info" className="ml-2 text-sm text-gray-700">
          Save my name, email, and website in this browser for the next time I comment.
        </label>
      </div>

      {/* Post Comment Button */}
      <button className="text-blue-600 font-semibold text-lg flex items-center hover:underline">
        Post Comment
        <span className="ml-1">»</span>
      </button>
    </div>
  );
}

export default Comments;