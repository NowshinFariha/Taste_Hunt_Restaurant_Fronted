"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const images = [
  "/photo-base2.jpg",
  "/photo-base%201.jpg",
  "/photo-base3.jpg"
];

const LandingPage: React.FC = () =>{
  const router = useRouter();
  const [current, setCurrent] = useState(0);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2500); 
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-yellow-50 min-h-screen font-sans">
     
      <header className="flex flex-col md:flex-row justify-between items-center px-6 py-4 bg-yellow-100 shadow">
        <div className="flex items-center gap-2 mb-2 md:mb-0">
          <img src="\food-2085075_960_720.png" alt="Taste Hunt Logo" className="h-10 w-10 rounded-full" />
          <span className="font-bold text-xl md:text-2xl text-pink-700">Taste Hunt</span>
        </div>
        <div className="flex flex-col items-center md:items-start">
          <span className="font-bold text-2xl md:text-3xl text-gray-900 leading-tight">Order your best</span>
          <span className="text-lg md:text-xl text-gray-700 -mt-1">Food any time</span>
        </div>
        <div className="flex items-center gap-4 mt-2 md:mt-0">
          <button
            className="btn btn-outline btn-warning flex items-center gap-2 px-6 py-2 rounded-full border-2 border-yellow-400 hover:bg-yellow-200 hover:border-yellow-500 text-yellow-800 font-bold shadow-md transition-all duration-200 drop-shadow-lg focus:ring-2 focus:ring-yellow-400 focus:outline-none"
            onClick={() => router.push("/auth/login")}
          >
            <i className="fa-solid fa-right-to-bracket text-lg"></i>
            <span>Login</span>
          </button>
          <button
            className="btn btn-warning flex items-center gap-2 px-6 py-2 rounded-full border-2 border-yellow-400 bg-gradient-to-r from-yellow-300 to-yellow-500 hover:from-yellow-400 hover:to-yellow-600 text-yellow-900 font-bold shadow-md transition-all duration-200 drop-shadow-lg focus:ring-2 focus:ring-yellow-400 focus:outline-none"
            onClick={() => router.push("/auth/register")}
          >
            <i className="fa-solid fa-user-plus text-lg"></i>
            <span>Register</span>
          </button>
          <button
            className="btn btn-outline btn-success"
            onClick={() => router.push("/order/cart")}
            aria-label="Go to Cart"
          >
            <i className="fa-solid fa-cart-shopping mr-2"></i> Cart
          </button>
          <span className="text-xl"><i className="fa-regular fa-bell"></i></span>
          <span className="text-xl"><i className="fa-solid fa-bars"></i></span>
        </div>
      </header>

 


      <section className="flex flex-col items-center mt-6">
        <div className="w-full max-w-lg h-64 rounded-xl shadow-lg overflow-hidden relative">
          {images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`Slide ${idx + 1}`}
              className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-700 ${current === idx ? "opacity-100 z-10" : "opacity-0 z-0"}`}
              style={{borderRadius: "1rem" }}
            />
          ))}
        </div>
        <div className="flex gap-2 mt-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              className={`w-3 h-3 rounded-full ${current === idx ? "bg-yellow-700" : "bg-yellow-300"}`}
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
        <h1 className="text-3xl font-bold mt-6 mb-2 text-yellow-900 text-center">
          Hungry? Let&apos;s Fix that
        </h1>
        <button
          className="btn btn-error mt-2"
          onClick={() => router.push("/menu")}
        >
          See Menu
        </button>
      </section>

      {/* Special Offer Section */}
      <section className="mt-10 px-4">
        <h2 className="text-xl font-bold mb-4 text-yellow-800">Offer</h2>
        <div className="flex flex-col md:flex-row gap-4 justify-center items-stretch">
          <div className="card bg-base-100 shadow p-0 w-full md:w-1/3 flex flex-col items-center hover:scale-105 transition-transform duration-300">
            <img src="/offer1.png" className="rounded-t-lg w-full h-32 object-cover" />
            <div className="p-3 flex-1 flex flex-col justify-center items-center">
              <span className="font-semibold text-yellow-700">Burger Offer</span>
            </div>
          </div>
          <div className="card bg-base-100 shadow p-0 w-full md:w-1/3 flex flex-col items-center hover:scale-105 transition-transform duration-300">
            <img src="/special-food-offer2.png" className="rounded-t-lg w-full h-32 object-cover" />
            <div className="p-3 flex-1 flex flex-col justify-center items-center">
              <span className="font-semibold text-pink-700">50% Off</span>
            </div>
          </div>
          <div className="card bg-base-100 shadow p-0 w-full md:w-1/3 flex flex-col items-center hover:scale-105 transition-transform duration-300">
            <img src="/yellow-and-red-special-offe3.png" className="rounded-t-lg w-full h-32 object-cover" />
            <div className="p-3 flex-1 flex flex-col justify-center items-center">
              <span className="font-semibold text-red-700">Weekend Special</span>
            </div>
          </div>
        </div>
      </section>

      {/* Top Categories */}
      <section className="mt-10 px-4">
        <h2 className="text-xl font-bold mb-4 text-yellow-800">Top Categories</h2>
        <div className="grid grid-cols-3 gap-4">
          <button
            className={`flex flex-col items-center bg-base-100 shadow p-4 rounded-lg transition cursor-pointer border-2 ${activeCategory === "food" ? "border-yellow-500 bg-yellow-50" : "border-transparent hover:border-yellow-400 hover:bg-yellow-100"}`}
            onClick={() => {
              setActiveCategory("food");
              router.push("/menu?category=food");
            }}
            type="button"
          >
            <img
              src="/photo-food2.png"
              className="rounded-lg mb-2 w-24 h-24 object-cover"
              alt="Food"
            />
            <span className="font-bold text-green-700 text-lg">FOOD</span>
          </button>
          <button
            className={`flex flex-col items-center bg-base-100 shadow p-4 rounded-lg transition cursor-pointer border-2 ${activeCategory === "salad" ? "border-pink-400 bg-pink-50" : "border-transparent hover:border-yellow-400 hover:bg-yellow-100"}`}
            onClick={() => {
              setActiveCategory("salad");
              router.push("/menu?category=salad");
            }}
            type="button"
          >
            <img
              src="/premium_photo-salad.png"
              className="rounded-lg mb-2 w-24 h-24 object-cover"
              alt="Salad"
            />
            <span className="font-bold text-green-700 text-lg">SALAD</span>
          </button>
          <button
            className={`flex flex-col items-center bg-base-100 shadow p-4 rounded-lg transition cursor-pointer border-2 ${activeCategory === "drink" ? "border-blue-400 bg-blue-50" : "border-transparent hover:border-yellow-400 hover:bg-yellow-100"}`}
            onClick={() => {
              setActiveCategory("drink");
              router.push("/menu?category=drink");
            }}
            type="button"
          >
            <img
              src="/photo-drink.png"
              className="rounded-lg mb-2 w-24 h-24 object-cover"
              alt="Drink"
            />
            <span className="font-bold text-green-700 text-lg">DRINK</span>
          </button>
        </div>
      </section>

      {/* Table Reservation and Order Tracking */}
      <section className="flex justify-center gap-10 mt-10">
        <div className="flex flex-col items-center">
          <span className="text-4xl text-pink-600"><i className="fa-solid fa-chair"></i></span>
          <span className="font-semibold mt-2">Table Reservations</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-4xl text-orange-500"><i className="fa-solid fa-mug-hot"></i></span>
          <span className="font-semibold mt-2">Order Tracking</span>
        </div>
      </section>

      {/* Customer Review */}
      <section className="mt-10 px-4">
        <h2 className="text-xl font-bold mb-4 text-yellow-800">Customer Review</h2>
        {(() => {
          const reviews = [
            {
              img: "https://randomuser.me/api/portraits/men/45.jpg", 
              name: "Jishan Paul",
              text: "Hundreds of satisfied customers have shared their experiences after using our services. Their feedback is our inspiration, and we always strive to ensure that every customer’s experience is unique and satisfying.",
              rating: 5
            },
            {
              img: "https://randomuser.me/api/portraits/women/44.jpg",
              name: "Maya Rahman",
              text: "The food was delicious and the service was excellent! I will definitely come back again.",
              rating: 5
            },
            {
              img: "https://randomuser.me/api/portraits/men/32.jpg",
              name: "Arif Hossain",
              text: "Great ambiance and very friendly staff. Highly recommended for family dinners.",
              rating: 4
            },
            {
              img: "https://randomuser.me/api/portraits/women/65.jpg",
              name: "Nusrat Jahan",
              text: "Loved the desserts! The environment is cozy and perfect for friends.",
              rating: 5
            }
          ];
          const [reviewIdx, setReviewIdx] = React.useState(0);
          React.useEffect(() => {
            const interval = setInterval(() => {
              setReviewIdx((prev) => (prev + 1) % reviews.length);
            }, 2500);
            return () => clearInterval(interval);
          }, []);
          return (
            <div className="card bg-base-100 shadow p-4 flex flex-row gap-4 items-center transition-opacity duration-700" key={reviewIdx} style={{opacity: 1}}>
              <img src={reviews[reviewIdx].img} className="rounded-lg w-32 h-24 object-cover" alt={reviews[reviewIdx].name} />
              <div>
                <p>{reviews[reviewIdx].text}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="font-bold">{reviews[reviewIdx].name}</span>
                  <span className="text-yellow-500">{'★'.repeat(reviews[reviewIdx].rating)}</span>
                </div>
              </div>
            </div>
          );
        })()}
      </section>

      {/* Restaurant View */}
      <section className="mt-10 px-4 flex flex-col items-center">
        <h2 className="text-xl font-bold mb-4 text-yellow-800">Beautiful Restaurant View</h2>
        {(() => {
          const restaurantImages = [
            "/photo-res view 1.png",
            "/premium_photo-view2.png"
          ];
          const [restIdx, setRestIdx] = React.useState(0);
          React.useEffect(() => {
            const interval = setInterval(() => {
              setRestIdx((prev) => (prev + 1) % restaurantImages.length);
            }, 2500);
            return () => clearInterval(interval);
          }, []);
          return (
            <div className="card bg-base-100 shadow-lg p-2 flex flex-col items-center w-full max-w-md mx-auto">
              <img
                src={restaurantImages[restIdx]}
                className="rounded-lg w-full h-40 object-cover transition-opacity duration-700 border-2 border-yellow-100"
                alt="Restaurant View"
                key={restIdx}
              />
              <div className="mt-2 text-center text-yellow-700 font-semibold text-sm">Enjoy our cozy and beautiful restaurant environment!</div>
            </div>
          );
        })()}
      </section>

      


      <footer className="mt-10 bg-yellow-100 py-8 px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <ul className="flex flex-wrap gap-4 text-sm text-gray-700">
              <li>Our Menu</li>
              <li>Careers</li>
              <li>About us</li>
              <li>Contact</li>           
            </ul>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-2xl font-bold">i&apos;m lovin&apos; it®</span>
            <a href="#" className="text-xl"><i className="fa-brands fa-facebook"></i></a>
            <a href="#" className="text-xl"><i className="fa-brands fa-instagram"></i></a>
          </div>
        </div>
        <div className="text-center text-xs text-gray-500 mt-4">
          Privacy Policy | Terms & Conditions <br />
          Copyright © 2025 Taste Hunt BD
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;