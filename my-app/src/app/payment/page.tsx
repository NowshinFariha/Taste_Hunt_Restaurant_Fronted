"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

interface Payment {
  id: number;
  amount: number;
  status: string;
}

const PaymentPage: React.FC = () => {
  const [payments, setPayments] = useState<Payment[]>([]);

  useEffect(() => {
    axios.get("http://localhost:3000/payments/5", { withCredentials: true })
      .then(res => {
        let paymentsArr: unknown[] = [];
        if (Array.isArray(res.data)) {
          paymentsArr = res.data;
        } else if (res.data && typeof res.data === 'object' && 'payments' in res.data && Array.isArray((res.data as any).payments)) {
          paymentsArr = (res.data as any).payments;
        } else if (res.data && typeof res.data === 'object' && 'id' in res.data && 'amount' in res.data && 'status' in res.data) {
          paymentsArr = [res.data];
        }
        setPayments(
          paymentsArr.filter(
            (p: any): p is Payment =>
              p && typeof p.id === 'number' && typeof p.amount === 'number' && typeof p.status === 'string'
          )
        );
      })
      .catch(() => setPayments([]));
  }, []);

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 rounded-xl shadow-xl bg-gradient-to-br from-yellow-50 via-white to-yellow-100">
      <h2 className="text-3xl font-bold mb-6 text-center text-yellow-700">Payments</h2>
      {payments.length === 0 ? (
        <div className="text-center text-gray-400 italic">No payments found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr>
                <th className="bg-yellow-100 text-yellow-900">#</th>
                <th className="bg-yellow-100 text-yellow-900">Amount</th>
                <th className="bg-yellow-100 text-yellow-900">Status</th>
                <th className="bg-yellow-100 text-yellow-900">Method</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment, idx) => (
                <tr key={payment.id} className="hover:bg-yellow-50">
                  <td>{idx + 1}</td>
                  <td>
                    <span className="badge badge-success badge-outline bg-yellow-100 text-yellow-900 border-yellow-300">{payment.amount} 	F3</span>
                  </td>
                  <td>
                    <span className={`badge badge-outline bg-yellow-50 border-yellow-300 ${payment.status === 'success' ? 'badge-success text-green-800' : payment.status === 'pending' ? 'badge-warning text-yellow-800' : 'badge-error text-red-800'}`}>{payment.status}</span>
                  </td>
                  <td>
                    <div className="flex gap-2 items-center">
                      {payment.id % 3 === 0 && <span className="badge badge-info">bKash</span>}
                      {payment.id % 3 === 1 && <span className="badge badge-error">Nagad</span>}
                      {payment.id % 3 === 2 && <span className="badge badge-primary">Card</span>}
                    </div>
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
          onClick={() => window.location.href = "/Landingpage"}
        >
          <i className="fa-solid fa-arrow-left mr-2"></i> Back to Home
        </button>
      </div>
    </div>
  );
};

export default PaymentPage;