import React from 'react';

function Automobile() {
  const article = {
    id: 1,
    image: "image12.jpg",
    category: "Automobile",
    title: "Automobile: All the Stats, Facts. You'll Ever Need to Know",
    author: "akbarh",
    date: "June 28, 2021",
    description: "Cursus iaculis etiam in In nullam donec sem sed consequat scelerisque nibh amet, massa egestas risus, gravida vel amet, imperdiet ...",
  };

  return (
    <div className="flex-1">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Automobile</h2>
        <a href="#" className="text-blue-600 font-semibold flex items-center hover:underline">
          View All
          <span className="ml-1">→</span>
        </a>
      </div>
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-72 object-cover "
        />
        <div className="p-4">
          <span className="text-sm font-semibold text-gray-700 bg-gray-200 rounded-full px-3 py-1 mb-2 inline-block">
            {article.category}
          </span>
          <h3 className="text-xl font-bold mb-2 text-gray-900">{article.title}</h3>
          <p className="text-sm text-gray-500 mb-2">{article.author} | {article.date}</p>
          <p className="text-gray-600">{article.description}</p>
        </div>
      </div>
    </div>
  );
}

export default Automobile;