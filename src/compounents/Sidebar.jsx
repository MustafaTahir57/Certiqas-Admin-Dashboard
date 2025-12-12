import { Link, useLocation } from "react-router-dom";
import logo from "../assets/certiqas white 2.svg";
import { authAtom } from "../state/authState";
import { useRecoilValue } from "recoil";

export default function Sidebar({ open, setOpen }) {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;
  const auth = useRecoilValue(authAtom);

  return (
    <div
      className={`
        fixed top-0 left-0 h-full w-64 bg-[#141414] border-r border-[#1A1A1A] p-6
        transform transition-transform duration-300 z-40
        ${open ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0
      `}
      style={{ fontSize: "14px" }}
    >
      <img src={logo} alt="" width={56.42} />
      <div
        className="mx-auto my-5"
        style={{ borderBottom: "1px solid #212121", width: "97%" }}
      ></div>

      <Link to="/AddProperty">
        <button
          className={`w-full py-2 rounded-md transition text-start ps-2 ${isActive("/AddProperty") ? "bg-[#002D59]" : "bg-transparent"
            }`}
        >
          Add Property
        </button>
      </Link>

      {auth?.role === "SuperAdmin" &&
        <Link to="/PendingVerification">
          <button
            className={`w-full mt-4 py-2 rounded-md transition text-start ps-2 ${isActive("/PendingVerification") ? "bg-[#002D59]" : "bg-transparent"
              }`}
          >
            Pending Verification
          </button>
        </Link>}

      <Link to="/MintedPropertiy">
        <button
          className={`w-full mt-4 py-2 rounded-md transition text-start ps-2 ${isActive("/MintedPropertiy") ? "bg-[#002D59]" : "bg-transparent"
            }`}
        >
          Verified Property
        </button>
      </Link>

      <Link to="/BrokerManagement">
        <button
          className={`w-full mt-4 py-2 rounded-md transition text-start ps-2 ${isActive("/BrokerManagement") ? "bg-[#002D59]" : "bg-transparent"
            }`}
        >
          Broker Management
        </button>
      </Link>
      {auth?.role !== "Assistant" && (
        <Link to="/AdminManagement">
          <button
            className={`w-full mt-4 py-2 rounded-md transition text-start ps-2 ${isActive("/AdminManagement") ? "bg-[#002D59]" : "bg-transparent"
              }`}
          >
            {auth?.role === "SuperAdmin"
              ? "Developer Management"
              : auth?.role === "Developer"
                ? "Assistant Management"
                : ""}
          </button>
        </Link>
      )}

    </div>
  );
}
