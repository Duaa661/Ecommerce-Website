import React, { useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import bg from "../../assets/bg0.gif";
import "./Home.css";
import Category from "../../components/Category/Category";
import { dummydata } from "../../components/Dummydata/dummydata";
import Product from "../../components/Product/product";
const Home = () => {
  const [cet, setcet] = useState(dummydata);
  function filterCategory(category) {
    const updateddata = dummydata.filter((item) => item.category === category);
    setcet(updateddata);
  }
  return (
    <div className="home">
      <div className="hero-bg">
        <img src={bg} alt="" />
      </div>
      <Category filterCategory={filterCategory} />
      <h1>Trending Products</h1>
      <div className="product-section">
        {cet.slice(0, 8).map((item) => {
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
  );
};

export default Home;
