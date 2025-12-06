import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  FaBox,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaShoppingBag,
  FaTag,
} from "react-icons/fa";

const Myorder = () => {
  const [myorder, setMyorder] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://backend-sigma-lac-4ewhy61yle.vercel.app/orders")
      .then((res) => {
        setMyorder(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered":
        return "text-green-600 border border-green-600";
      case "pending":
        return "text-orange-500 border border-orange-500";
      case "shipped":
        return "text-blue-600 border border-blue-600";
      case "cancelled":
        return "text-red-600 border border-red-600";
      default:
        return "-600 border border-gray-600";
    }
  };

  return (
    <div className="p-4 md:p-8 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-indigo-600">
              My Orders
            </h1>
            <p className="-600 mt-2">
              Track and manage all your orders in one place
            </p>
          </div>

          {/* Order Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="rounded-xl p-4 shadow-lg border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg border">
                  <FaBox className="text-indigo-600 text-lg" />
                </div>
                <div>
                  <p className="text-xs -500">Total</p>
                  <p className="text-xl font-bold -900">{myorder.length}</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl p-4 shadow-lg border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg border">
                  <FaShoppingBag className="text-green-600 text-lg" />
                </div>
                <div>
                  <p className="text-xs -500">Delivered</p>
                  <p className="text-xl font-bold -900">
                    {
                      myorder.filter(
                        (o) => o.status?.toLowerCase() === "delivered"
                      ).length
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-gray-300 border-t-indigo-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <FaBox className="text-indigo-600 text-xl" />
            </div>
          </div>
          <p className="mt-4 -600">Loading your orders...</p>
        </div>
      ) : (
        <>
          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {myorder.map((order, index) => (
              <div
                key={order._id}
                className="relative overflow-hidden rounded-2xl shadow-xl border border-gray-200"
              >
                <div className="card-body p-5 relative">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {order.status || "Processing"}
                        </span>
                        <span className="text-xs text-indigo-600 border px-2 py-1 rounded-full">
                          Order #{index + 1}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold -900">
                        {order?.productname}
                      </h3>
                    </div>

                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm -500">
                        <FaCalendarAlt className="text-indigo-500" />
                        {new Date(order?.createdAt).toLocaleDateString()}
                      </div>
                      <div className="text-xs -400">
                        {new Date(order?.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="my-4 h-px bg-gray-300"></div>

                  {/* Details */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <FaUser className="text-indigo-600" />
                      <div>
                        <div className="text-xs -500">Buyer</div>
                        <div className="font-semibold -900">
                          {order?.bayername}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <FaEnvelope className="text-blue-600" />
                      <div>
                        <div className="text-xs -500">Email</div>
                        <div className="font-semibold text-sm -900">
                          {order?.bayeremail}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <FaPhone className="text-green-600" />
                      <div>
                        <div className="text-xs -500">Phone</div>
                        <div className="font-semibold -900">
                          {order?.bayernumber}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <FaMapMarkerAlt className="text-amber-600" />
                      <div className="flex-1">
                        <div className="text-xs -500">Address</div>
                        <div className="font-semibold text-sm -900">
                          {order?.bayeraddress}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block">
            <div className="rounded-2xl shadow-xl overflow-hidden border border-gray-200">
              <div className="p-6 border-b">
                <h2 className="text-xl font-bold flex items-center gap-3">
                  <FaShoppingBag />
                  Recent Orders
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr>
                      <th className="py-4 px-6 text-left font-bold">Order #</th>
                      <th className="py-4 px-6 text-left font-bold">
                        Product Details
                      </th>
                      <th className="py-4 px-6 text-left font-bold">
                        Customer Info
                      </th>
                      <th className="py-4 px-6 text-left font-bold">Status</th>
                      <th className="py-4 px-6 text-left font-bold">
                        Order Date
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {myorder.map((order, index) => (
                      <tr key={order._id} className="border-b">
                        <td className="py-4 px-6 font-bold text-indigo-600">
                          #{index + 1}
                        </td>

                        <td className="py-4 px-6">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl border flex items-center justify-center">
                              <FaBox className="text-indigo-600 text-lg" />
                            </div>
                            <div>
                              <div className="font-bold ">
                                {order?.productname}
                              </div>
                              <div className="flex items-center gap-2 mt-1">
                                <FaTag className="text-xs" />
                                <span className="text-sm -">
                                  SKU: {order?._id?.slice(-8).toUpperCase()}
                                </span>
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="py-4 px-6">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <FaUser className="text-indigo-500" />
                              <span className="font-semibold ">
                                {order?.bayername}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <FaEnvelope className="text-blue-500" />
                              <span className="text-sm ">
                                {order?.bayeremail}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <FaPhone className="text-green-500" />
                              <span className="text-sm ">
                                {order?.bayernumber}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td className="py-4 px-6">
                          <span
                            className={`px-3 py-2 rounded-lg text-sm font-semibold border ${getStatusColor(
                              order.status
                            )}`}
                          >
                            {order.status || "Processing"}
                          </span>
                          <div className="mt-2 flex items-center gap-2 text-sm -600">
                            <FaMapMarkerAlt className="text-amber-500" />
                            <span className="truncate">
                              {order?.bayeraddress}
                            </span>
                          </div>
                        </td>

                        <td className="py-4 px-6">
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                              <FaCalendarAlt className="text-indigo-500" />
                              <span className="font-semibold ">
                                {new Date(
                                  order?.createdAt
                                ).toLocaleDateString()}
                              </span>
                            </div>
                            <span className="text-sm ">
                              {new Date(order?.createdAt).toLocaleTimeString(
                                [],
                                {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                  second: "2-digit",
                                }
                              )}
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Empty State */}
          {myorder.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="relative mb-6">
                <div className="w-32 h-32 rounded-full border flex items-center justify-center">
                  <FaBox className="text-6xl text-indigo-600" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-16 h-16 rounded-full border flex items-center justify-center">
                  <FaShoppingBag className="text-2xl text-emerald-600" />
                </div>
              </div>

              <h3 className="text-2xl font-bold -800 mb-2">No orders yet</h3>
              <p className="-600 text-center max-w-md mb-6">
                Your orders will appear here once you make a purchase.
              </p>

              <button className="px-6 py-3 text-indigo-600 border rounded-lg font-semibold shadow hover:shadow-lg transition">
                Start Shopping
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Myorder;
