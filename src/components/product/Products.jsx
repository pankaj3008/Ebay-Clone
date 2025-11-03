import React, { useEffect, useState } from "react";
import "../../index.css";

const Products = () => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://products-2c548-default-rtdb.firebaseio.com/.json")
      .then((res) => res.json())
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 className="text-center text-xl mt-10">Loading...</h2>;
  }

  return (
    <div className="p-6">
      {Object.keys(data).map((category) => (
        <div key={category}>
          <h2 className="text-2xl font-bold my-4">{category}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data[category].map((item) => (
              <div key={item.id} className="border p-4 rounded-lg shadow">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-56 object-cover rounded-lg"
                />
                <h3 className="text-lg font-semibold mt-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
                <p className="text-blue-600 font-bold mt-1">${item.price}</p>
                <p className="text-yellow-500">⭐ {item.rating}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Products;
