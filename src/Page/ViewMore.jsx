/* CLEAN VERSION — All background colors removed */

import React, { useContext, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../Provider/AuthProvider";
import Swal from "sweetalert2";

const ViewMore = () => {
  const { user } = useContext(AuthContext);
  const { id } = useParams();
  const [model, setModel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    axios
      .get(`https://backend-sigma-lac-4ewhy61yle.vercel.app/model/${id}`)
      .then((res) => {
        setModel(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to fetch model data");
        setLoading(false);
      });
  }, [id]);

  const handleorder = (e) => {
    e.preventDefault();
    const form = e.target;

    const formdata = {
      productid: id,
      productname: form.modelname.value,
      bayername: form.bayername.value,
      bayeremail: form.bayeremail.value,
      bayernumber: form.bayernumber.value,
      bayeraddress: form.bayeraddress.value,
      createdAt: new Date().toISOString(),
    };

    axios
      .post("https://backend-sigma-lac-4ewhy61yle.vercel.app/orders", formdata)
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "Order Placed!",
          text: "Your request has been successfully submitted.",
        });
        document.getElementById("my_modal_5").close();
      })
      .catch(() => {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Something went wrong! Please try again.",
        });
      });
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading model data...</p>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        <p>{error}</p>
      </div>
    );

  if (!model)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Model not found</p>
      </div>
    );

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <div className="mb-8">
          <Link
            to="/"
            className="group inline-flex items-center gap-3 px-6 py-3 rounded-2xl border hover:border-blue-400 transition-all"
          >
            <div className="p-2 rounded-lg">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
            </div>
            <span className="font-semibold">All Models</span>
          </Link>
        </div>

        {/* Card */}
        <div className="rounded-3xl border shadow-xl overflow-hidden">
          {/* Hero Image */}
          <div className="relative h-72 md:h-150 overflow-hidden">
            <img
              src={model.image}
              alt={model.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-6 left-6 right-6">
              <h1 className="text-4xl md:text-5xl font-bold  drop-shadow-lg">
                {model.name}
              </h1>

              <div className="flex flex-wrap gap-3 mt-3">
                <span className="px-4 py-2 rounded-full  border text-sm">
                  {model.framework}
                </span>
                <span className="px-4 py-2 rounded-full  border text-sm">
                  {model.useCase}
                </span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left */}
              <div className="lg:col-span-2 space-y-8">
                {/* Description */}
                <div>
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                    <div className="p-2 rounded-lg">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    About This Model
                  </h2>

                  <p className="text-lg leading-relaxed p-6 rounded-xl border">
                    {model.description}
                  </p>
                </div>

                {/* Specs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 rounded-2xl border">
                    <h3 className="text-lg font-semibold mb-3">Dataset</h3>
                    <p className="text-xl font-bold">{model.dataset}</p>
                  </div>

                  <div className="p-6 rounded-2xl border">
                    <h3 className="text-lg font-semibold mb-3">Framework</h3>
                    <p className="text-xl font-bold">{model.framework}</p>
                  </div>
                </div>
              </div>

              {/* Right */}
              <div className="space-y-6">
                <div className=" p-6 rounded-2xl border">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-3">
                    <div className="p-2 rounded-lg">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                    </div>
                    Creator Info
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-medium">Created By</p>
                      <p className="text-xl font-semibold">{model.createdBy}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Created At</p>
                      <p className="text-lg font-medium">
                        {new Date(model.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-2xl border">
                  <h3 className="text-lg font-bold mb-4">Use Case</h3>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border font-medium">
                    {model.useCase}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-12 pt-8 border-t flex flex-wrap gap-4">
              <button className="px-8 py-4 rounded-xl border font-semibold">
                Download Model
              </button>

              <button
                className="px-8 py-4 rounded-xl border font-semibold"
                onClick={() =>
                  document.getElementById("my_modal_5").showModal()
                }
              >
                Request Access
              </button>

              <dialog id="my_modal_5" className="modal">
                <div className="modal-box">
                  <h3 className="font-bold text-lg">Order Request</h3>

                  <form method="dialog">
                    <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                      ✕
                    </button>
                  </form>

                  <form
                    className="flex flex-col items-center justify-center w-full max-w-md mx-auto"
                    method="dialog"
                    onSubmit={handleorder}
                  >
                    <fieldset className="fieldset border rounded-box w-xs p-4">
                      <legend>Page details</legend>

                      <label className="label">Product Name </label>
                      <input
                        value={model?.name}
                        name="modelname"
                        type="text"
                        className="input"
                        readOnly
                      />

                      <label className="label">Buyer Name</label>
                      <input
                        value={user?.displayName}
                        name="bayername"
                        type="text"
                        className="input"
                        readOnly
                      />

                      <label className="label">Buyer Email</label>
                      <input
                        value={user?.email}
                        name="bayeremail"
                        type="email"
                        className="input"
                        readOnly
                      />

                      <label className="label">Buyer Number</label>
                      <input name="bayernumber" type="text" className="input" />

                      <label className="label">Buyer Address</label>
                      <textarea name="bayeraddress" className="textarea" />
                    </fieldset>

                    <div className="modal-action">
                      <button
                        type="button"
                        className="btn"
                        onClick={() =>
                          document.getElementById("my_modal_5").close()
                        }
                      >
                        Cancel
                      </button>
                      <button type="submit" className="btn btn-primary">
                        Order Now
                      </button>
                    </div>
                  </form>
                </div>
              </dialog>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewMore;
