import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import Swal from "sweetalert2";

const Mymodel = () => {
  const [mymodel, setMymodel] = useState([]);
  const { user } = useContext(AuthContext);

  // Dropdown options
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

  // modal states
  const [openModal, setOpenModal] = useState(false);
  const [editData, setEditData] = useState(null);

  // Fetch user's models
  useEffect(() => {
    if (!user?.email) return;

    fetch(
      `https://backend-sigma-lac-4ewhy61yle.vercel.app/mymodel?createdBy=${user.email}`
    )
      .then((res) => res.json())
      .then((data) => setMymodel(data))
      .catch((err) => console.log(err));
  }, [user?.email]);

  // open edit modal
  const handleEditOpen = (model) => {
    setEditData(model);
    setOpenModal(true);
  };

  // update model
  const handleUpdate = (e) => {
    e.preventDefault();
    const form = e.target;

    const updated = {
      name: form.name.value,
      framework: form.framework.value,
      useCase: form.useCase.value,
      dataset: form.dataset.value,
      image: form.image.value,
      description: form.description.value,
    };

    // 🚀 CORRECT URL + CORRECT ID
    fetch(
      `https://backend-sigma-lac-4ewhy61yle.vercel.app/update/${editData._id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      }
    )
      .then((res) => res.json())
      .then((data) => {
        console.log("Update Response:", data);

        if (data.result?.modifiedCount > 0 || data.result?.matchedCount > 0) {
          Swal.fire("Success!", "Model Updated!", "success");

          // Update UI instantly
          setMymodel(
            mymodel.map((item) =>
              item._id === editData._id ? { ...item, ...updated } : item
            )
          );

          setOpenModal(false);
        } else {
          Swal.fire("Nothing changed!", "Try updating something.", "info");
        }
      })
      .catch(() => Swal.fire("Error", "Update failed", "error"));
  };

  // DELETE model
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This cannot be undone!",
      icon: "warning",
      showCancelButton: true,
    });

    if (result.isConfirmed) {
      fetch(`https://backend-sigma-lac-4ewhy61yle.vercel.app/model/${id}`, {
        method: "DELETE",
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.deletedCount > 0) {
            setMymodel(mymodel.filter((item) => item._id !== id));
            Swal.fire("Deleted!", "Your model is removed.", "success");
          }
        });
    }
  };

  return (
    <div>
      {/* TABLE LIST */}
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th></th>
              <th>Model Name</th>
              <th>Framework</th>
              <th>Use Case</th>
              <th>Dataset</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {mymodel.map((item) => (
              <tr key={item._id}>
                <td>
                  <input type="checkbox" className="checkbox" />
                </td>

                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img src={item.image} alt={item.name} />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{item.name}</div>
                      <div className="text-sm opacity-50">
                        {item.description.slice(0, 25)}...
                      </div>
                    </div>
                  </div>
                </td>

                <td>{item.framework}</td>
                <td>{item.useCase}</td>
                <td>{item.dataset}</td>
                <td>{new Date(item.createdAt).toLocaleDateString()}</td>

                <td className="space-x-2 flex">
                  <button
                    onClick={() => handleEditOpen(item)}
                    className="btn btn-warning btn-xs"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item._id)}
                    className="btn btn-error btn-xs"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* EDIT MODAL */}
      {openModal && editData && (
        <dialog open className="modal modal-open">
          <div className="modal-box max-w-xl">
            <h3 className="font-bold text-lg mb-3">Update Model</h3>

            <form onSubmit={handleUpdate} className="space-y-3">
              <input
                type="text"
                name="name"
                defaultValue={editData.name}
                className="input input-bordered w-full"
                required
              />

              <select
                name="framework"
                defaultValue={editData.framework}
                className="select select-bordered w-full"
                required
              >
                <option disabled>Select Framework</option>
                {frameworks.map((fw) => (
                  <option key={fw} value={fw}>
                    {fw}
                  </option>
                ))}
              </select>

              <select
                name="useCase"
                defaultValue={editData.useCase}
                className="select select-bordered w-full"
                required
              >
                <option disabled>Select Use Case</option>
                {useCases.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>

              <input
                type="text"
                name="dataset"
                defaultValue={editData.dataset}
                className="input input-bordered w-full"
                required
              />

              <input
                type="text"
                name="image"
                defaultValue={editData.image}
                className="input input-bordered w-full"
                required
              />

              <textarea
                name="description"
                defaultValue={editData.description}
                className="textarea textarea-bordered w-full"
                required
              ></textarea>

              <div className="modal-action">
                <button className="btn btn-primary" type="submit">
                  Update
                </button>
                <button
                  className="btn"
                  type="button"
                  onClick={() => setOpenModal(false)}
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </dialog>
      )}
    </div>
  );
};

export default Mymodel;
