import { HiMenu } from "react-icons/hi";
import { useNavigate } from "react-router-dom";


export default function Topbar({ setOpen }) {
  const navigate = useNavigate()
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };
  return (
    <div className="">
      <button
        className="lg:hidden text-2xl"
        onClick={() => setOpen(true)}
      >
        <HiMenu />
      </button>
      <div className="flex justify-between items-center">
        <div className="">
          <h2 className=" font-semibold" style={{ fontSize: "32px" }}>Welcome back, John</h2>
          <p className="text-sm text-gray-400">
            Measure your advertising ROI and report website traffic.
          </p></div>


        <button className="px-4 py-2 border border-red-600 text-red-600 rounded-md hover:bg-red-600 hover:text-white transition" onClick={handleLogout}>
          Log Out
        </button>
      </div>
    </div>
  );
}
