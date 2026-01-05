import { HiMenu } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import { authAtom } from "../state/authState";
import { useRecoilValue } from "recoil";
import { useSetRecoilState } from "recoil";


export default function Topbar({ setOpen }) {
  const navigate = useNavigate()
  const auth = useRecoilValue(authAtom)
  const setAuth = useSetRecoilState(authAtom);
  const name = auth?.user?.name
  const handleLogout = () => {
    setAuth({
      token: null,
      role: null,
      user: null,
    });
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
          <h2 className=" font-semibold fss" >Welcome back, {name ?? "Mahi"}</h2>
          <p className="textsm text-gray-400">
          Manage all property listings, approvals, developers, brokers, and blockchain certificates
          </p></div>


        <button className=" border border-red-600 text-red-600  rounded-md hover:bg-red-600 hover:text-white transition fssmall" onClick={handleLogout}>
          Log Out
        </button>
      </div>
    </div>
  );
}
