import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";
import axios from "axios";
import Swal from "sweetalert2";

const AddModel = () => {
  const { user } = React.useContext(AuthContext);
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [imagePreview, setImagePreview] = useState("");

  const frameworks = [
    "TensorFlow",
    "PyTorch",
    "Keras",
    "Scikit-learn",
    "MXNet",
    "Caffe",
    "ONNX",
  ];

  const useCases = [
    "NLP",
    "Computer Vision",
    "Speech Recognition",
    "Recommendation Systems",
    "Time Series",
    "Generative AI",
    "Reinforcement Learning",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);

    const form = e.target;
    const modeldata = {
      name: form.name.value,
      framework: form.framework.value,
      useCase: form.useCase.value,
      dataset: form.dataset.value,
      image: form.image.value,
      description: form.description.value,
      createdBy: user?.email,
      createdAt: new Date().toISOString(),
      purchased: 0,
    };

    axios
      .post("https://backend-sigma-lac-4ewhy61yle.vercel.app/model", modeldata)
      .then(() => {
        setSuccess(true);
        setSubmitting(false);

        Swal.fire({
          icon: "success",
          title: "Model Added!",
          text: "Your AI model has been added successfully!",
          timer: 2000,
          showConfirmButton: false,
        });

        setTimeout(() => {
          form.reset();
          setSuccess(false);
          navigate("/allmodel");
        }, 2000);
      })
      .catch(() => {
        setSubmitting(false);
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Something went wrong!",
        });
      });
  };

  const handleImageChange = (e) => {
    setImagePreview(e.target.value);
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <div className="mb-6">
          <button
            onClick={() => navigate("/allmodel")}
            className="px-6 py-3 rounded-xl border  "
          >
            ← Back to All Models
          </button>
        </div>

        {success && (
          <div className="mb-6 p-4 border rounded-xl text-green-600">
            Model Added Successfully! Redirecting...
          </div>
        )}

        {/* Main Card */}
        <div className="border rounded-3xl shadow-xl p-8">
          {/* Title */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Add New AI Model</h1>
            <p className="text-gray-500">
              Share your AI model with the community
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="font-medium">Model Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="e.g., BERT, ResNet"
                  className="w-full p-3 border rounded-xl"
                  required
                />
              </div>

              <div>
                <label className="font-medium">Framework *</label>
                <select
                  name="framework"
                  className="w-full p-3 border rounded-xl"
                  required
                >
                  <option value="" disabled>
                    Select Framework
                  </option>
                  {frameworks.map((fw) => (
                    <option key={fw} value={fw}>
                      {fw}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-medium">Use Case *</label>
                <select
                  name="useCase"
                  className="w-full p-3 border rounded-xl"
                  required
                >
                  <option value="" disabled>
                    Select Use Case
                  </option>
                  {useCases.map((uc) => (
                    <option key={uc} value={uc}>
                      {uc}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-medium">Dataset *</label>
                <input
                  type="text"
                  name="dataset"
                  placeholder="e.g., ImageNet, MNIST"
                  className="w-full p-3 border rounded-xl"
                  required
                />
              </div>
            </div>

            {/* Image */}
            <div>
              <label className="font-medium">Image URL *</label>
              <input
                type="url"
                name="image"
                onChange={handleImageChange}
                placeholder="https://example.com/model.jpg"
                className="w-full p-3 border rounded-xl"
                required
              />
              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-32 h-32 mt-3 object-cover border rounded-xl"
                />
              )}
            </div>

            {/* Description */}
            <div>
              <label className="font-medium">Description *</label>
              <textarea
                name="description"
                rows="4"
                maxLength="500"
                className="w-full p-3 border rounded-xl"
                required
              ></textarea>
            </div>

            {/* Creator Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="font-medium">Created By</label>
                <input
                  value={user?.email || "Not logged in"}
                  readOnly
                  className="w-full p-3 border rounded-xl bg-gray-100"
                />
              </div>

              <div>
                <label className="font-medium">Creation Date</label>
                <input
                  value={new Date().toLocaleDateString()}
                  readOnly
                  className="w-full p-3 border rounded-xl bg-gray-100"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={submitting || !user}
                className="flex-1 p-4 rounded-xl text-white bg-blue-600 disabled:opacity-50"
              >
                {submitting ? "Adding..." : "Add Model"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/allmodel")}
                className="flex-1 p-4 rounded-xl border"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddModel;
