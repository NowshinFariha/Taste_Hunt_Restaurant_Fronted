"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

interface CartItem {
  id: number;
  menuItemId: string;
  quantity: number;
}

interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: "food" | "salad" | "drink";
  img?: string;
}

const Cart: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
   
    axios.get<MenuItem[]>("http://localhost:3000/menu/all_menu")
      .then(res => {
        if (Array.isArray(res.data) && res.data.length > 0) {
         
          axios.get<{ items: CartItem[] }>("http://localhost:3000/orders/cart", { withCredentials: true })
            .then(cartRes => {
              if (!cartRes.data.items || cartRes.data.items.length === 0) {
                const demoItems = res.data.slice(0, 5);
                Promise.all(
                  demoItems.map(item =>
                    axios.post("http://localhost:3000/orders/cart", {
                      menuItemId: item.id,
                      quantity: 1
                    }, { withCredentials: true })
                  )
                ).then(() => {
                 
                  axios.get<{ items: CartItem[] }>("http://localhost:3000/orders/cart", { withCredentials: true })
                    .then(newCart => setCart(newCart.data.items));
                });
              } else {
                setCart(cartRes.data.items);
              }
            });
        }
      });
  }, []);

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 rounded-3xl shadow-2xl bg-gradient-to-br from-yellow-50 via-white to-yellow-100 border-4 border-yellow-200">
      <h2 className="text-4xl font-extrabold mb-8 text-center text-yellow-700 drop-shadow">Your Cart</h2>
      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12">
          <svg width="60" height="60" fill="none" viewBox="0 0 24 24" className="mb-4 text-yellow-300"><path d="M7 18c-1.1 0-2-.9-2-2V7c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2v9c0 1.1-.9 2-2 2H7zm0 0v1a3 3 0 006 0v-1" stroke="#f59e42" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <div className="text-xl text-gray-400 italic font-semibold">No items in cart</div>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-yellow-200 bg-white">
          <table className="table w-full">
            <thead>
              <tr>
                <th className="bg-yellow-200 text-yellow-900 text-lg font-bold border-b-2 border-yellow-300">#</th>
                <th className="bg-yellow-200 text-yellow-900 text-lg font-bold border-b-2 border-yellow-300">Item</th>
                <th className="bg-yellow-200 text-yellow-900 text-lg font-bold border-b-2 border-yellow-300">Quantity</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item, idx) => (
                <tr key={item.id} className="hover:bg-yellow-50 transition">
                  <td className="font-bold text-yellow-700">{idx + 1}</td>
                  <td>
                    <span className="badge badge-info badge-outline text-base font-semibold bg-yellow-100 text-yellow-800 border-yellow-300 px-4 py-2">{item.menuItemId}</span>
                  </td>
                  <td>
                    <span className="badge badge-success badge-outline text-base font-semibold bg-yellow-200 text-yellow-900 border-yellow-300 px-4 py-2">{item.quantity}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="flex flex-col sm:flex-row justify-end gap-4 mt-8">
        <button
          className="btn btn-outline btn-info btn-lg shadow-md w-full sm:w-auto text-lg font-bold px-8"
          onClick={() => window.location.href = "/order/history"}
        >
          <i className="fa-solid fa-clock-rotate-left mr-2"></i> Order History
        </button>
        <button
          className="btn btn-warning btn-lg shadow-md w-full sm:w-auto text-lg font-bold px-8"
          onClick={() => window.location.href = "/payment"}
        >
          <i className="fa-solid fa-credit-card mr-2"></i> Proceed to Payment
        </button>
      </div>
    </div>
  );
};

export default Cart;