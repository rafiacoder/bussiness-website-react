import React from 'react';

function StockMarket() {
  const articles = [
    {
      id: 1,
      image: "image4.jpg",
      category: "Stock Market",
      title: "What Your Relationship With Stock Market Says About You",
      author: "akbarh",
      date: "June 28, 2021",
      description: "Cursus iaculis etiam in In nullam donec sem sed consequat scelerisque nibh amet, massa egestas risus, gravida vel amet, imperdiet ...",
    },
    {
      id: 2,
      image: "image5.jpg",
      category: "Stock Market",
      title: "How I Learned to Stop Worrying and Love Stock Market",
      author: "akbarh",
      date: "June 28, 2021",
      description: "Cursus iaculis etiam in In nullam donec sem sed consequat scelerisque nibh amet, massa egestas risus, gravida vel amet, imperdiet ...",
    },
    {
      id: 3,
      image: "image6.jpg",
      category: "Stock Market",
      title: "Why Stock Market Affects Men and Women Differently",
      author: "akbarh",
      date: "June 28, 2021",
      description: "Cursus iaculis etiam in In nullam donec sem sed consequat scelerisque nibh amet, massa egestas risus, gravida vel amet, imperdiet ...",
    },
  ];

  return (
    <div className="py-10 px-4 md:px-6 bg-gray-100">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 md:mb-0">Stock Market</h2>
        <a href="#" className="text-blue-600 font-semibold flex items-center hover:underline text-sm md:text-base">
          View All
          <span className="ml-1">→</span>
        </a>
      </div>

      {/* Article Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {articles.map((article) => (
          <div key={article.id} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
            <img 
              src={article.image} 
              alt={article.title} 
              className="w-full h-48 md:h-56 lg:h-64 object-cover" 
            />
            <div className="p-4 flex flex-col flex-1">
              <button className="text-xs md:text-sm font-semibold text-gray-700 bg-gray-200 rounded-full px-3 py-1 mb-2 w-fit">
                {article.category}
              </button>
              <h3 className="text-lg md:text-xl font-bold mb-2 text-gray-900">{article.title}</h3>
              <p className="text-xs md:text-sm text-gray-500 mb-2">{article.author} | {article.date}</p>
              <p className="text-gray-600 text-sm md:text-base flex-1">{article.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StockMarket;
