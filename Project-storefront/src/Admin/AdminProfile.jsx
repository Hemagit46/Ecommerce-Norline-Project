export default function AdminProfile() {

  const admin = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <div className="max-w-xl bg-white p-6 rounded-xl shadow">

      <h2 className="text-2xl font-bold mb-6">Edit Profile</h2>

      <div className="space-y-4">

        <div>
          <label className="block text-sm mb-1">Username</label>
          <input
            type="text"
            defaultValue={admin?.username}
            className="w-full border px-3 py-2 rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Role</label>
          <input
            type="text"
            defaultValue={admin?.role}
            disabled
            className="w-full border px-3 py-2 rounded-lg bg-gray-100"
          />
        </div>

        <button className="bg-black text-white px-4 py-2 rounded-lg">
          Save Changes
        </button>

      </div>

    </div>
  );
}
