import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getOrders } from "../services/storage"; 

export default function Account() {
  const navigate = useNavigate();
  // Initialize user from local storage
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  
  const [userOrders, setUserOrders] = useState([]);
  const [myReviews, setMyReviews] = useState([]); // NEW: State for database reviews
  const [activeSection, setActiveSection] = useState("orders");
  const [showModal, setShowModal] = useState(null);
  const [message, setMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [changePasswordForm, setChangePasswordForm] = useState({ newPassword: "", confirmPassword: "" });
  
  const [profileEdit, setProfileEdit] = useState({ 
    email: user?.email || "", 
    phone: user?.phone || "" 
  });

  const [reviewForm, setReviewForm] = useState({ 
    orderId: "", 
    rating: 5, 
    comment: "" 
  });

  // Fetch data on load: User Sync, Orders, and Reviews
  useEffect(() => {
    const fetchData = async () => {
      if (user?.username) {
        try {
          // 1. Sync User Data
          const userRes = await fetch(`http://localhost:9090/api/user/${user.username}`);
          if (userRes.ok) {
            const freshData = await userRes.json();
            setUser(freshData);
            localStorage.setItem("user", JSON.stringify(freshData));
            setProfileEdit({ email: freshData.email, phone: freshData.phone });
          }

          // 2. Fetch Reviews from Database
          const reviewsRes = await fetch(`http://localhost:9090/api/reviews/${user.username}`);
          if (reviewsRes.ok) {
            const reviewsData = await reviewsRes.json();
            setMyReviews(reviewsData || []);
          }
        } catch (err) {
          console.error("Failed to sync data:", err);
        }
      }
    };

    fetchData();
    
    // Fetch local orders
    if (user?.username) {
      getOrders(user.username)
        .then(data => setUserOrders(data || []))
        .catch(err => console.error(err));
    }
  }, []);

  if (!user) { navigate("/"); return null; }
  const filterOrders = (status) => userOrders.filter((o) => o.status === status);

  // --- ACTIONS ---

  const handleUpdateProfile = async () => {
    try {
      const res = await fetch("http://localhost:9090/api/update-profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...user, email: profileEdit.email, phone: profileEdit.phone }),
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data);
        localStorage.setItem("user", JSON.stringify(data));
        setMessage("Profile Updated Successfully!");
        setShowModal("success");
        setActiveSection("orders");
      }
    } catch (err) { console.error(err); }
  };

  const handlePasswordChange = async () => {
    if (changePasswordForm.newPassword !== changePasswordForm.confirmPassword) {
      setPasswordError("Passwords do not match");
      return;
    }
    try {
      const res = await fetch("http://localhost:9090/api/change-password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: user.username, newPassword: changePasswordForm.newPassword }),
      });
      if (res.ok) {
        setMessage("Password Changed Successfully!");
        setShowModal("success");
        setPasswordError("");
      }
    } catch (err) { console.error(err); }
  };

  const confirmDelete = async () => {
    try {
      const res = await fetch(`http://localhost:9090/api/delete-account/${user.username}`, { method: "DELETE" });
      if (res.ok) {
        localStorage.removeItem("user");
        navigate("/");
      }
    } catch (err) { console.error(err); }
  };

  // NEW: Submit Review to Backend
  const handleSubmitReview = async () => {
    if (!reviewForm.orderId || !reviewForm.comment.trim()) {
      setMessage("Please select an order and enter a comment");
      setShowModal("error");
      return;
    }

    try {
      const res = await fetch("http://localhost:9090/api/submit-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: user.username,
          orderId: reviewForm.orderId,
          rating: reviewForm.rating,
          comment: reviewForm.comment
        }),
      });

      if (res.ok) {
        setMessage("Review submitted successfully!");
        setShowModal("success");
        setReviewForm({ orderId: "", rating: 5, comment: "" });
        // Refresh local review list
        const updated = await fetch(`http://localhost:9090/api/reviews/${user.username}`).then(r => r.json());
        setMyReviews(updated);
      }
    } catch (err) { console.error(err); }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 md:px-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">My Account</h1>
          <button onClick={() => setShowModal("logout")} className="bg-red-600 text-white px-4 py-2 rounded font-bold">Logout</button>
        </div>

        {activeSection !== "orders" && (
          <button onClick={() => setActiveSection("orders")} className="mb-4 text-blue-600 font-semibold hover:underline">
            &lt; Back to Account Dashboard
          </button>
        )}

        {/* 1. DASHBOARD VIEW */}
        {activeSection === "orders" && (
          <>
            <div className="bg-white rounded-lg shadow-md p-8 mb-8">
              <h2 className="text-2xl font-bold mb-6">My Orders</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['unpaid', 'processing', 'delivered', 'returned'].map(s => (
                  <div key={s} onClick={() => navigate(`/${s}-orders`)} className="p-4 border rounded cursor-pointer text-center hover:bg-gray-50 transition">
                    <p className="font-semibold capitalize">{s}</p>
                    <p className="text-2xl font-bold">{filterOrders(s).length}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white p-6 rounded shadow text-center cursor-pointer hover:shadow-md transition">
                <p className="text-3xl font-bold text-gray-900">174</p><p className="text-gray-500 font-bold">Points</p>
              </div>
              <div className="bg-white p-6 rounded shadow text-center cursor-pointer hover:shadow-md transition">
                <p className="text-3xl font-bold text-gray-900">3</p><p className="text-gray-500 font-bold">Coupons</p>
              </div>
              <div className="bg-white p-6 rounded shadow text-center cursor-pointer hover:shadow-md transition">
                <p className="text-3xl font-bold text-gray-900">₹0</p><p className="text-gray-500 font-bold">Wallet</p>
              </div>
              <div onClick={() => navigate("/wishlist")} className="bg-white p-6 rounded shadow text-center cursor-pointer hover:shadow-md transition">
                <p className="text-3xl font-bold text-gray-900">255</p><p className="text-gray-500 font-bold">Wishlist</p>
              </div>
            </div>
          </>
        )}

        {/* 2. REVIEWS VIEW */}
        {activeSection === "reviews" && (
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">My Reviews</h2>
              <button onClick={() => setShowModal("review")} className="bg-black text-white px-4 py-2 rounded font-bold hover:bg-gray-800 transition">Write a Review</button>
            </div>
            {myReviews.length === 0 ? (
              <p className="text-gray-500 text-center py-10">You haven't written any reviews yet.</p>
            ) : (
              <div className="space-y-4">
                {myReviews.map((rev) => (
                  <div key={rev.id} className="border-b pb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold">Order #{rev.orderId}</span>
                      <span className="text-yellow-500">{"★".repeat(rev.rating)}</span>
                    </div>
                    <p className="text-gray-700 italic">"{rev.comment}"</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 3. PROFILE VIEW */}
        {activeSection === "profile" && (
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">Edit Profile</h2>
            <div className="space-y-4 max-w-md">
              <label className="block text-sm font-bold">Email Address</label>
              <input type="email" value={profileEdit.email} onChange={(e) => setProfileEdit({...profileEdit, email: e.target.value})} className="w-full border p-2 rounded focus:ring-2 focus:ring-black" />
              <label className="block text-sm font-bold">Phone Number</label>
              <input type="text" value={profileEdit.phone} onChange={(e) => setProfileEdit({...profileEdit, phone: e.target.value})} className="w-full border p-2 rounded focus:ring-2 focus:ring-black" />
              <button onClick={handleUpdateProfile} className="bg-black text-white px-6 py-2 rounded mt-4 hover:bg-gray-800 transition">Save Changes</button>
            </div>
          </div>
        )}

        {/* 4. SETTINGS VIEW */}
        {activeSection === "settings" && (
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">Account Settings</h2>
            <div className="space-y-4">
              <button onClick={() => setShowModal("changePassword")} className="w-full text-left p-4 border rounded font-bold hover:bg-gray-50 transition">Change Password</button>
              <button onClick={() => setShowModal("deleteAccount")} className="w-full text-left p-4 border rounded text-red-600 font-bold hover:bg-red-50 transition">Delete Account</button>
            </div>
          </div>
        )}

        {/* BOTTOM MENU */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold border-b-2 border-black pb-4 mb-6">My Account</h2>
          <div className="space-y-4">
            <button onClick={() => setActiveSection("reviews")} className="w-full text-left py-4 px-4 border-b font-bold hover:bg-gray-50 transition">My Reviews</button>
            <button onClick={() => setActiveSection("profile")} className="w-full text-left py-4 px-4 border-b font-bold hover:bg-gray-50 transition">My Profile</button>
            <button onClick={() => setActiveSection("settings")} className="w-full text-left py-4 px-4 font-bold hover:bg-gray-50 transition">Settings</button>
          </div>
        </div>
      </div>

      {/* MODALS */}
      {showModal === "review" && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-8 rounded shadow-lg max-w-md w-full">
            <h2 className="text-2xl font-bold mb-6">Write a Review</h2>
            <div className="space-y-4">
              <select 
                value={reviewForm.orderId} 
                onChange={(e) => setReviewForm({ ...reviewForm, orderId: e.target.value })} 
                className="w-full border p-2 rounded"
              >
                <option value="">Select an order</option>
                {userOrders.map(o => <option key={o.id} value={o.id}>Order #{o.id}</option>)}
              </select>
              <select 
                value={reviewForm.rating} 
                onChange={(e) => setReviewForm({ ...reviewForm, rating: parseInt(e.target.value) })} 
                className="w-full border p-2 rounded"
              >
                {[5, 4, 3, 2, 1].map(r => <option key={r} value={r}>{r} Stars</option>)}
              </select>
              <textarea 
                placeholder="Share your experience..." 
                value={reviewForm.comment} 
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })} 
                className="w-full border p-2 rounded h-24" 
              />
              <div className="flex gap-3">
                <button onClick={handleSubmitReview} className="flex-1 bg-black text-white py-2 rounded font-bold">Submit</button>
                <button onClick={() => setShowModal(null)} className="flex-1 bg-gray-200 py-2 rounded font-bold">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showModal === "changePassword" && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-8 rounded shadow-lg max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">Update Password</h2>
            {passwordError && <p className="text-red-500 text-sm mb-4 font-semibold">{passwordError}</p>}
            <input type="password" placeholder="New Password" value={changePasswordForm.newPassword} onChange={(e) => setChangePasswordForm({...changePasswordForm, newPassword: e.target.value})} className="w-full border p-2 mb-4 rounded" />
            <input type="password" placeholder="Confirm Password" value={changePasswordForm.confirmPassword} onChange={(e) => setChangePasswordForm({...changePasswordForm, confirmPassword: e.target.value})} className="w-full border p-2 mb-6 rounded" />
            <div className="flex gap-3">
              <button onClick={handlePasswordChange} className="flex-1 bg-black text-white py-2 rounded font-bold">Update</button>
              <button onClick={() => setShowModal(null)} className="flex-1 bg-gray-200 py-2 rounded font-bold">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {showModal === "deleteAccount" && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 text-center">
          <div className="bg-white p-8 rounded shadow-lg max-w-sm w-full">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Confirm Deletion</h2>
            <p className="text-gray-600 mb-6">Are you sure? This will permanently remove your account from our database.</p>
            <div className="flex gap-3">
              <button onClick={confirmDelete} className="flex-1 bg-red-600 text-white py-2 rounded font-bold hover:bg-red-700">Delete</button>
              <button onClick={() => setShowModal(null)} className="flex-1 bg-gray-200 py-2 rounded font-bold">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {showModal === "success" && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 text-center">
          <div className="bg-white p-8 rounded shadow-xl max-w-sm w-full">
            <div className="text-green-500 text-5xl mb-2">✓</div>
            <p className="font-bold text-lg">{message}</p>
            <button onClick={() => setShowModal(null)} className="mt-4 bg-black text-white px-8 py-2 rounded font-bold">OK</button>
          </div>
        </div>
      )}

      {showModal === "logout" && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 text-center">
          <div className="bg-white p-8 rounded shadow-lg max-w-sm w-full">
            <h2 className="text-2xl font-bold mb-4">Logout?</h2>
            <p className="text-gray-600 mb-6">Are you sure you want to end your session?</p>
            <div className="flex gap-3">
              <button onClick={() => {localStorage.removeItem("user"); navigate("/");}} className="flex-1 bg-black text-white py-2 rounded font-bold">Yes</button>
              <button onClick={() => setShowModal(null)} className="flex-1 bg-gray-200 py-2 rounded font-bold">No</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}