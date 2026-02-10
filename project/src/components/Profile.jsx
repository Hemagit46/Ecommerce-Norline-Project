export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="bg-white text-black p-4 rounded-xl shadow">
      <h2 className="font-bold mb-3">Profile</h2>

      <p><b>Username:</b> {user?.username}</p>
      <p><b>Role:</b> {user?.role}</p>
      <p><b>Reward Points:</b> 250</p>
    </div>
  );
}
