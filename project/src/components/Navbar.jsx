import { useNavigate } from "react-router-dom";

export default function Navbar({ title }) {
  const nav = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    nav("/");
  };

  return (
    <div className="bg-black text-white p-4 flex justify-between">
      <h1 className="font-bold">{title}</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
