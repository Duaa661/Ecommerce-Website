import React from 'react'
import Cart from '../../components/Cart/Cart'
import './CartCard.css'
import emptycart from '../../assets/emptycart.png'
import { useSelector } from 'react-redux';
const CardCard = () => {
  let items = useSelector((state) => state);
  return (
    <div className='cart'>
      {items.cart.length <= 0 ?
        <div className='empty-cart'>
          <img src={emptycart} alt="" />
          <h1>Empty Cart</h1>
      </div>
        :
        <div className="cartCard-section">
          {items.cart.map((item)=>(
              <Cart key={item.id} name={item.name} price={item.price} image={item.image} id={item.id} />
          ))}

          <div className="price-section">
            <span>Total Products:{items.cart.length}</span>
            <span>Total Rp: {items.cart.reduce((total, item) => total + item.price, 0)}</span>
          </div>
        </div>
      }
    </div>
  )
}

export default CardCard
