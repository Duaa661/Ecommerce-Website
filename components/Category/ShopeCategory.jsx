import React from 'react'
import { categories } from '../Api/CategoryApi'
import './Category.css'
const ShopeCategory = ({filterCategory}) => {
  return (
    <div className='category-section'>
          {categories.map((item) => {
              return(<div className="category-card" key={item.id} onClick={() => filterCategory(item.name)}>
                  <img src={item.image} alt={item.name} />
                  <span>{item.name}</span>

          </div>)
      })}
    </div>
  )
}

export default ShopeCategory
