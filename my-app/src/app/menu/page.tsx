"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams, useRouter } from "next/navigation";

interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: "food" | "salad" | "drink";
  img?: string;
}

const Menu: React.FC = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCategory = searchParams.get("category");
  const [activeCategory, setActiveCategory] = useState<string | null>(initialCategory || "food");
  const [menu, setMenu] = useState<MenuItem[]>([
  
    { id: 1, name: "Beef Burger", price: 420, category: "food", img: "/Beef burger.webp" },
    { id: 2, name: "Chicken Pizza", price: 550, category: "food", img: "/Chicken-Pizza.jpg" },
    { id: 3, name: "French Fries", price: 120, category: "food", img: "/French-fries.webp" },
    { id: 4, name: "Paneer Tikka", price: 280, category: "food", img: "/Paneer-Tikka.jpg" },
    { id: 5, name: "Fried Rice", price: 220, category: "food", img: "/Fried Rice.jpg" },
    { id: 6, name: "Chicken Fried", price: 350, category: "food", img: "/Fried-chicken.jpg" },
  

    { id: 7, name: "Greek Salad", price: 180, category: "salad", img: "/Greek Salad.jpg" },
    { id: 8, name: "Caesar Salad", price: 200, category: "salad", img: "/Caesar Salad.jpg" },
    { id: 9, name: "Fruit Salad", price: 150, category: "salad", img: "/Fruit Salad.jpg" },
    { id: 10, name: "Chicken Salad", price: 220, category: "salad", img: "/Chicken-Salad.jpg" },
    { id: 11, name: "Caprese Salad", price: 170, category: "salad", img: "/Caprese-Salad.webp" },
    { id: 12, name: "Waldorf Salad", price: 210, category: "salad", img: "/Waldorf Salad.jpg" },

    
    { id: 13, name: "Mango Juice", price: 90, category: "drink", img: "/mango-juice.png" },
    { id: 14, name: "Lemonade", price: 60, category: "drink", img: "/lemonade.jpg" },
    { id: 15, name: "Cold Coffee", price: 120, category: "drink", img: "/cold-coffee.jpg" },
    { id: 16, name: "Orange Juice", price: 100, category: "drink", img: "/Orange-Juice.jpg" },
    { id: 17, name: "Strawberry Shake", price: 130, category: "drink", img: "/Strawberry-Milkshake.jpg" },
    { id: 18, name: "Coca Cola", price: 50, category: "drink", img: "/coca-cola.webp" }
  ]);

  useEffect(() => {
    axios.get<MenuItem[]>("http://localhost:3000/order/cart")
      .then(res => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setMenu(res.data);
        } else {
          setMenu([
            { id: 1, name: "Beef Burger", price: 420, category: "food", img: "/Beef burger.webp" },
            { id: 2, name: "Chicken Pizza", price: 550, category: "food", img: "/Chicken-Pizza.jpg" },
            { id: 3, name: "French Fries", price: 120, category: "food", img: "/French-fries.webp" },
            { id: 4, name: "Paneer Tikka", price: 280, category: "food", img: "/Paneer-Tikka.jpg" },
            { id: 5, name: "Fried Rice", price: 220, category: "food", img: "/Fried Rice.jpg" },
            { id: 6, name: "Chicken Fried", price: 350, category: "food", img: "/Fried-chicken.jpg" },
            { id: 7, name: "Greek Salad", price: 180, category: "salad", img: "/Greek Salad.jpg" },
            { id: 8, name: "Caesar Salad", price: 200, category: "salad", img: "/Caesar Salad.jpg" },
            { id: 9, name: "Fruit Salad", price: 150, category: "salad", img: "/Fruit Salad.jpg" },
            { id: 10, name: "Chicken Salad", price: 220, category: "salad", img: "/Chicken-Salad.jpg" },
            { id: 11, name: "Caprese Salad", price: 170, category: "salad", img: "/Caprese-Salad.webp" },
            { id: 12, name: "Waldorf Salad", price: 210, category: "salad", img: "/Waldorf Salad.jpg" },
            { id: 13, name: "Mango Juice", price: 90, category: "drink", img: "/mango-juice.png" },
            { id: 14, name: "Lemonade", price: 60, category: "drink", img: "/lemonade.jpg" },
            { id: 15, name: "Cold Coffee", price: 120, category: "drink", img: "/cold-coffee.jpg" },
            { id: 16, name: "Orange Juice", price: 100, category: "drink", img: "/Orange-Juice.jpg" },
            { id: 17, name: "Strawberry Shake", price: 130, category: "drink", img: "/Strawberry-Milkshake.jpg" },
            { id: 18, name: "Coca Cola", price: 50, category: "drink", img: "/coca-cola.webp" }
          ]);
        }
      })
      .catch(() => setMenu([
        { id: 1, name: "Beef Burger", price: 420, category: "food", img: "/Beef burger.webp" },
        { id: 2, name: "Chicken Pizza", price: 550, category: "food", img: "/Chicken-Pizza.jpg" },
        { id: 3, name: "French Fries", price: 120, category: "food", img: "/French-fries.webp" },
        { id: 4, name: "Paneer Tikka", price: 280, category: "food", img: "/Paneer-Tikka.jpg" },
        { id: 5, name: "Fried Rice", price: 220, category: "food", img: "/Fried Rice.jpg" },
        { id: 6, name: "Chicken Fried", price: 350, category: "food", img: "/Fried-chicken.jpg" },
        { id: 7, name: "Greek Salad", price: 180, category: "salad", img: "/Greek Salad.jpg" },
        { id: 8, name: "Caesar Salad", price: 200, category: "salad", img: "/Caesar Salad.jpg" },
        { id: 9, name: "Fruit Salad", price: 150, category: "salad", img: "/Fruit Salad.jpg" },
        { id: 10, name: "Chicken Salad", price: 220, category: "salad", img: "/Chicken-Salad.jpg" },
        { id: 11, name: "Caprese Salad", price: 170, category: "salad", img: "/Caprese-Salad.webp" },
        { id: 12, name: "Waldorf Salad", price: 210, category: "salad", img: "/Waldorf Salad.jpg" },
        { id: 13, name: "Mango Juice", price: 90, category: "drink", img: "/mango-juice.png" },
        { id: 14, name: "Lemonade", price: 60, category: "drink", img: "/lemonade.jpg" },
        { id: 15, name: "Cold Coffee", price: 120, category: "drink", img: "/cold-coffee.jpg" },
        { id: 16, name: "Orange Juice", price: 100, category: "drink", img: "/Orange-Juice.jpg" },
        { id: 17, name: "Strawberry Shake", price: 130, category: "drink", img: "/Strawberry-Milkshake.jpg" },
        { id: 18, name: "Coca Cola", price: 50, category: "drink", img: "/coca-cola.webp" }
      ]));
  }, []);

  const handleAddToCart = async (item: MenuItem) => {
    try {
      await axios.post("http://localhost:3000/order/cart", {
        menuItemId: item.id,
        quantity: 1
      }, { withCredentials: true });
      
      setTimeout(() => {
        router.push("/order/cart");
      }, 200);
    } catch (error) {
      alert("Failed to add to cart!");
    }
  };

  const categories = [
    { key: "food", label: "Food" },
    { key: "salad", label: "Salad" },
    { key: "drink", label: "Drinks" }
  ];

  return (
    <div className="max-w-4xl mx-auto mt-10 rounded-xl p-6 bg-gradient-to-br from-yellow-50 via-pink-50 to-white min-h-screen">
      <div className="flex justify-end mb-4">
        <button
          className="btn btn-circle btn-outline btn-success text-2xl flex items-center justify-center shadow hover:bg-green-100"
          onClick={() => router.push("/order/cart")}
          aria-label="Go to Cart"
        >
          <i className="fa-solid fa-cart-shopping"></i>
        </button>
      </div>
      <h2 className="text-2xl font-bold mb-6 text-center">Menu</h2>
      <div className="flex flex-col md:flex-row gap-6">
        {categories.map(cat => (
          <div
            key={cat.key}
            id={cat.key}
            className={`flex-1 rounded-xl p-4 shadow-lg border-2 transition-all duration-300 ${activeCategory === cat.key ? "border-yellow-500 bg-yellow-50" : "border-transparent bg-white"}`}
          >
            <h3 className="text-xl font-semibold mb-4 text-yellow-800 border-b pb-1 text-center">{cat.label}</h3>
            <div className="grid grid-cols-1 gap-4">
              {!Array.isArray(menu) ? (
                <div className="text-gray-400 italic text-center">No {cat.label} items found.</div>
              ) : menu.filter(item => item.category === cat.key).length === 0 ? (
                <div className="text-gray-400 italic text-center">No {cat.label} items found.</div>
              ) : (
                menu.filter(item => item.category === cat.key).map(item => (
                  <div key={item.id} className="card bg-base-100 shadow p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    {item.img && (
                      <img src={item.img} alt={item.name} className="w-24 h-20 object-cover rounded-lg mb-2 md:mb-0" />
                    )}
                    <div className="flex-1">
                      <h4 className="font-bold text-lg">{item.name}</h4>
                      <p className="text-gray-700">Price: {item.price} ৳</p>
                    </div>
                    <button
                      className="btn btn-success mt-2 md:mt-0"
                      onClick={() => handleAddToCart(item)}
                    >
                      Add to Cart
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;