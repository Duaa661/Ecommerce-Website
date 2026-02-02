import  { useState } from 'react'
import { dummydata } from '../../components/Dummydata/dummydata';
import ShopeCategory from '../../components/Category/ShopeCategory';
import Product from '../../components/Product/product';
import './Shope.css'
import { FaShopify } from 'react-icons/fa';
const Shope = () => {
    
const [cet, setcet] = useState(dummydata)
    function filterCategory(category) {
        if (category === "All") {
            setcet(dummydata)
        }
        else {
            const updateddata = dummydata.filter((item) => item.category === category);
            setcet(updateddata);
        }
  }
  return (
    <div className='shop'>
          <ShopeCategory filterCategory={filterCategory} />
          <div className="heading">
              <span>Shop</span>
                <FaShopify/>
              </div>
      <div className="product-section">
        {cet.map((item) => {
          return (
            <Product
              item={item}
              name={item.name}
              price={item.price}
              image={item.image}
            />
          );
        })}
      </div>
    
    </div>
  )
}

export default Shope
