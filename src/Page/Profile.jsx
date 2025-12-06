import React from "react";
import { AuthContext } from "../Provider/AuthProvider";
import auth from "../firebase/firebase.config";
import { updateProfile } from "firebase/auth";

const Profile = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const { user, setUser } = React.useContext(AuthContext);

  const handleIsOpen = () => {
    if (!user) {
      alert("Please log in to update your profile.");
      return;
    }
    setIsOpen((prev) => !prev);
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);

    const name = e.target.name.value;
    const photoUrl = e.target.photoUrl.value;

    try {
      await updateProfile(auth.currentUser, {
        displayName: name,
        photoURL: photoUrl,
      });

      setUser({ ...user, displayName: name, photoURL: photoUrl });
      setSuccess(true);
      setLoading(false);

      setTimeout(() => {
        setIsOpen(false);
        setSuccess(false);
      }, 2000);
    } catch (error) {
      console.log(error);
      alert("Failed to update profile. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-100 via-base-200 to-base-300 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Success Toast */}
        {success && (
          <div className="toast toast-top toast-center z-50">
            <div className="alert alert-success animate-fadeIn">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>Profile Updated Successfully!</span>
            </div>
          </div>
        )}

        {/* Profile Header Card */}
        <div className="card bg-base-100 shadow-2xl mb-8">
          <div className="card-body items-center text-center">
            {/* Avatar */}
            <div className="avatar mb-4">
              <div className="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-4">
                <img
                  src={user?.photoURL || "https://via.placeholder.com/150"}
                  alt="User Avatar"
                  className="bg-base-300"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/150";
                  }}
                />
              </div>
            </div>

            {/* User Info */}
            <h1 className="text-3xl font-bold text-primary">
              {user?.displayName || "User"}
            </h1>
            <p className="text-lg opacity-70">{user?.email}</p>
            <div className="badge badge-primary gap-2 mt-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              Verified Account
            </div>

            {/* Update Button */}
            <div className="card-actions mt-6">
              <button
                onClick={handleIsOpen}
                className="btn btn-primary btn-lg gap-2"
              >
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
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
                Update Profile
              </button>
            </div>
          </div>
        </div>

        {/* Update Form Modal */}
        {isOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-40">
            <div className="modal modal-open">
              <div className="modal-box max-w-md">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-primary">
                    Update Profile
                  </h3>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="btn btn-sm btn-circle btn-ghost"
                  >
                    ✕
                  </button>
                </div>

                <form onSubmit={handleUpdateProfile} className="space-y-6">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">
                        Display Name
                      </span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      defaultValue={user?.displayName || ""}
                      className="input input-bordered w-full"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-semibold">
                        Profile Photo URL
                      </span>
                    </label>
                    <input
                      type="url"
                      name="photoUrl"
                      defaultValue={user?.photoURL || ""}
                      className="input input-bordered w-full"
                      placeholder="https://example.com/photo.jpg"
                      required
                    />
                    <label className="label">
                      <span className="label-text-alt text-base-content/60">
                        Provide a direct link to your profile image
                      </span>
                    </label>
                  </div>

                  <div className="modal-action">
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="btn btn-ghost"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className={`btn btn-primary ${loading ? "loading" : ""}`}
                      disabled={loading}
                    >
                      {loading ? "Updating..." : "Save Changes"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {/* Account Created */}
          <div className="card bg-base-100 shadow-lg">
            <div className="card-body items-center text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="card-title text-lg">Account Created</h3>
              <p className="text-base-content/70">
                {user?.metadata?.creationTime
                  ? new Date(user.metadata.creationTime).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      }
                    )
                  : "Unknown"}
              </p>
            </div>
          </div>
        </div>

        {/* Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Account Security */}
          <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="card-body">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-success/10">
                  <svg
                    className="w-6 h-6 text-success"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <h3 className="card-title text-lg">🔒 Account Security</h3>
              </div>
              <p className="text-base-content/70">
                Your account is secured with{" "}
                <strong>Firebase Authentication</strong>. Keep your profile
                information updated for better protection.
              </p>
            </div>
          </div>

          {/* Community Status */}
          <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="card-body">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-primary/10">
                  <svg
                    className="w-6 h-6 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <h3 className="card-title text-lg">🌍 Community Status</h3>
              </div>
              <p className="text-base-content/70">
                As an active member, your contributions help others in the AI
                and tech community. Keep sharing your knowledge!
              </p>
            </div>
          </div>

          {/* Profile Tips */}
          <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="card-body">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-warning/10">
                  <svg
                    className="w-6 h-6 text-warning"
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
                <h3 className="card-title text-lg">💡 Profile Tips</h3>
              </div>
              <p className="text-base-content/70">
                Use a clear profile picture and accurate information to build
                trust with other users. Update regularly for better engagement.
              </p>
            </div>
          </div>

          {/* Support */}
          <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="card-body">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-info/10">
                  <svg
                    className="w-6 h-6 text-info"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                </div>
                <h3 className="card-title text-lg">🛟 Need Help?</h3>
              </div>
              <p className="text-base-content/70">
                If you need assistance with your account, contact our support
                team. We're here to help you 24/7.
              </p>
              <div className="card-actions justify-end mt-4">
                <button className="btn btn-sm btn-outline btn-info">
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
