import React from 'react';

function MustRead() {
  const articles = [
    {
      id: 1,
      image: "image16.jpg",
      category: "Must Read",
      subCategory: "Stock Market",
      title: "The Incredible Stock Market Product I Can't Live Without",
      author: "akbarh",
      date: "June 25, 2021",
      description: "Cursus iaculis etiam in In nullam donec sem sed consequat scelerisque nibh amet, massa egestas risus, gravida vel amet, imperdiet ...",
    },
    {
      id: 2,
      image: "image17.jpg",
      category: "Health",
      subCategory: "Must Read",
      title: "8 Powerful Habits to Master for Success in Health",
      author: "akbarh",
      date: "June 25, 2021",
      description: "Cursus iaculis etiam in In nullam donec sem sed consequat scelerisque nibh amet, massa egestas risus, gravida vel amet, imperdiet ...",
    },
  ];

  return (
    <div className="py-10 px-6 bg-gray-100">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Section: Must Read Articles */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800">Must Read</h2>
            <a href="#" className="text-blue-600 font-semibold flex items-center hover:underline">
              View All
              <span className="ml-1">→</span>
            </a>
          </div>
          <div className="flex flex-col gap-6">
            {articles.map((article) => (
              <div key={article.id} className="flex flex-col md:flex-row bg-white rounded-lg shadow-md overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full md:w-1/2 h-48 md:h-auto object-cover" 
                />
                <div className="p-4 md:w-1/2">
                  <div className="flex flex-wrap gap-2 mb-2">
                    <span className="text-sm font-semibold text-gray-700">{article.category}</span>
                    <span className="text-sm font-semibold text-gray-700">|</span>
                    <span className="text-sm font-semibold text-gray-700">{article.subCategory}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">{article.title}</h3>
                  <p className="text-sm text-gray-500 mb-2">{article.author} | {article.date}</p>
                  <p className="text-gray-600">{article.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Section: Social Media & Ad */}
        <div className="flex-1 flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-800">Stay connected</h2>
          </div>
          <div className="flex justify-between bg-white rounded-lg shadow-md p-4">
            <div className="flex flex-col items-center">
              <span className="text-lg font-bold">204,640</span>
              <span className="text-sm text-gray-500">Fans</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-lg font-bold">164,408</span>
              <span className="text-sm text-gray-500">Followers</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-lg font-bold">320,228</span>
              <span className="text-sm text-gray-500">Subscribers</span>
            </div>
          </div>
          <div className="relative rounded-lg overflow-hidden shadow-md">
            <img
              src="image18.jpg"
              alt="Take your business to the next level"
              className="w-full h-106 object-cover"
            />
            <div className="absolute inset-0 bg-opacity-50 flex flex-col justify-end p-6 text-white">
              <h3 className="text-xl font-bold">Take your business to the next level</h3>
              <p className="text-xs mt-2">Id ut vitae lacus, cursus sed augue dui</p>
              <a href="#" className="mt-2 text-blue-400 flex items-center">
                Get Start Now →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MustRead;