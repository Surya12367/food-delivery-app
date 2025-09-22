import React, { useContext, useState } from "react";
import "./PlaceOrder.css";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";

const PlaceOrder = () => {
  const { getTotalCartAmount, token, food_list, cartItems, url } =
    useContext(StoreContext);

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    phone: "",
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((data) => ({ ...data, [name]: value }));
  };

  const placeOrder = async (event) => {
    event.preventDefault();
    let orderItems = [];
    food_list.map((item) => {
      if (cartItems[item._id] > 0) {
        let itemInfo = item;
        itemInfo["quantity"] = cartItems[item._id];
        orderItems.push(itemInfo);
      }
    });
    let orderData = {
      address: data,
      items: orderItems,
      amount: getTotalCartAmount() + 2,
    };
    let response = await axios.post(url + "/api/order/place", orderData, {
      headers: { token },
    });
    if (response.data.success) {
      const { session_url } = response.data;
      window.location.replace(session_url);
    } else {
      alert("Order placement failed!");
    }
  };

  return (
    <form onSubmit={placeOrder} className="place-order">
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-fields">
          <input
            name="firstName"
            value={data.firstName}
            type="text"
            placeholder="First name"
            onChange={onChangeHandler}
            required
          />
          <input
            name="lastName"
            value={data.lastName}
            type="text"
            placeholder="Last name"
            onChange={onChangeHandler}
            required
          />
        </div>
        <input
          name="email"
          value={data.email}
          type="email"
          placeholder="Email address"
          onChange={onChangeHandler}
          required
        />
        <input
          name="street"
          value={data.street}
          type="text"
          placeholder="Street"
          onChange={onChangeHandler}
          required
        />
        <div className="multi-fields">
          <input
            name="city"
            value={data.city}
            type="text"
            placeholder="City"
            onChange={onChangeHandler}
            required
          />
          <input
            name="state"
            value={data.state}
            type="text"
            placeholder="State"
            onChange={onChangeHandler}
            required
          />
        </div>
        <div className="multi-fields">
          <input
            name="zipCode"
            value={data.zipCode}
            type="text"
            placeholder="Zip-code"
            onChange={onChangeHandler}
            required
          />
          <input
            name="country"
            value={data.country}
            type="text"
            placeholder="Country"
            onChange={onChangeHandler}
            required
          />
        </div>
        <input
          name="phone"
          value={data.phone}
          type="text"
          placeholder="Phone"
          onChange={onChangeHandler}
          required
        />
      </div>
      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery fee</p>
              <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>
                ${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}
              </b>
            </div>
            <hr />
          </div>
          <button type="submit">PROCEED TO PAYMENT</button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
