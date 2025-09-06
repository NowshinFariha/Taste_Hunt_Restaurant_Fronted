"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

interface Order {
  id: number;
  total: number;
  status: string;
}

const OrderHistory: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    axios.get("http://localhost:3000/orders/order/1", { withCredentials: true })
      .then(res => {
        let ordersArr: unknown[] = [];
        if (Array.isArray(res.data)) {
          ordersArr = res.data;
        } else if (res.data && typeof res.data === 'object' && 'orders' in res.data && Array.isArray((res.data as any).orders)) {
          ordersArr = (res.data as any).orders;
        } else if (res.data && typeof res.data === 'object' && 'id' in res.data && 'total' in res.data && 'status' in res.data) {
          ordersArr = [res.data];
        }
        setOrders(
          ordersArr.filter(
            (o: any): o is Order =>
              o && typeof o.id === 'number' && typeof o.total === 'number' && typeof o.status === 'string'
          )
        );
      })
      .catch(() => setOrders([]));
  }, []);

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 rounded-xl shadow-xl bg-gradient-to-br from-yellow-50 via-white to-yellow-100">
      <h2 className="text-3xl font-bold mb-6 text-center text-yellow-700">Order History</h2>
      {orders.length === 0 ? (
        <div className="text-center text-gray-400 italic">No orders found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr>
                <th className="bg-yellow-100 text-yellow-900">#</th>
                <th className="bg-yellow-100 text-yellow-900">Order ID</th>
                <th className="bg-yellow-100 text-yellow-900">Total</th>
                <th className="bg-yellow-100 text-yellow-900">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.filter((order): order is Order => !!order && typeof order.id === 'number' && typeof order.total === 'number' && typeof order.status === 'string').map((order, idx) => (
                <tr key={order.id} className="hover:bg-yellow-50">
                  <td>{idx + 1}</td>
                  <td>
                    <span className="badge badge-info badge-outline bg-yellow-50 text-yellow-800 border-yellow-300">#{order.id}</span>
                  </td>
                  <td>
                    <span className="badge badge-success badge-outline bg-yellow-100 text-yellow-900 border-yellow-300">{order.total}</span>
                  </td>
                  <td>
                    <span className="badge badge-warning badge-outline bg-yellow-50 text-yellow-800 border-yellow-300">{order.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="flex justify-end mt-6">
        <button
          className="btn btn-outline btn-warning btn-lg shadow-md"
          onClick={() => window.location.href = "/order/cart"}
        >
          <i className="fa-solid fa-arrow-left mr-2"></i> Back to Cart
        </button>
      </div>
    </div>
  );
};

export default OrderHistory;