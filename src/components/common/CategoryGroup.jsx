// src/components/CategoryGroup.jsx
import React from 'react';

const CategoryGroup = ({ title, items }) => {
  return (
    <div className="mb-4">
      {/* Category Heading (Bold) */}
      <h5 style={{fontSize:"16px"}} className="fw-semibold mb-3 p-1">{title}</h5>

      {/* List of Subcategories */}
      <ul className="list-unstyled p-1 m-0">
        {items.map((item, index) => (
          <li key={index}  className="mb-3">
            {/* The subcategory link - all text elements are hrefs */}
            <a 
              href={item.href} 
              style={{fontSize:"14px"}}
              className="text-decoration-none fw-semibold text-secondary small"
            >
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoryGroup;