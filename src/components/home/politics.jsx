import React from 'react';

function Politics() {
  const articles = [
    {
      id: 1,
      image: "image9.jpg",
      category: "Politics",
      title: "The Joy, Comfort and Stress-Reducing Power of Politics",
      author: "akbarh",
      date: "June 28, 2021",
      description: "Cursus iaculis etiam in In nullam donec sem sed consequat scelerisque nibh amet, massa egestas risus, gravida vel amet, imperdiet ...",
    },
    {
      id: 2,
      image: "image10.jpg",
      category: "Politics",
      title: "What Politics Says About Your Personal Style",
      author: "akbarh",
      date: "June 28, 2021",
      description: "Cursus iaculis etiam in In nullam donec sem sed consequat scelerisque nibh amet, massa egestas risus, gravida vel amet, imperdiet ...",
    },
    {
      id: 3,
      image: "image11.jpg",
      category: "Politics",
      title: "8 Surprising Ways Politics Can Affect You",
      author: "akbarh",
      date: "June 28, 2021",
      description: "Cursus iaculis etiam in In nullam donec sem sed consequat scelerisque nibh amet, massa egestas risus, gravida vel amet, imperdiet ...",
    },
  ];

  return (
    <div className="py-10 px-4 md:px-6 bg-gray-100">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 md:mb-0">Politics</h2>
        <a href="#" className="text-blue-600 font-semibold flex items-center text-sm md:text-base hover:underline">
          View All
          <span className="ml-1">→</span>
        </a>
      </div>

      {/* Article Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article) => (
          <div key={article.id} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-48 sm:h-56 md:h-60 lg:h-64 object-cover"
            />
            <div className="p-4 flex-1 flex flex-col">
              <button className="text-xs sm:text-sm font-semibold text-gray-700 bg-gray-200 rounded-full px-3 py-1 mb-2 w-fit">
                {article.category}
              </button>
              <h3 className="text-lg sm:text-xl md:text-xl font-bold mb-2 text-gray-900">{article.title}</h3>
              <p className="text-xs sm:text-sm text-gray-500 mb-2">{article.author} | {article.date}</p>
              <p className="text-gray-600 text-sm sm:text-base flex-1">{article.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Politics;
