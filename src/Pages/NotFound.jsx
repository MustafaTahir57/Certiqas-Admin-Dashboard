import { Link } from "react-router-dom";
import logo from "../assets/certiqas white 2.svg";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0F0F0F] flex flex-col items-center justify-center p-6 text-white">
      <img src={logo} alt="Certiqas" width={150} className="mb-8" />
      
      <div className="text-center">
        <h1 className="text-9xl font-bold text-[#002D59] mb-4">404</h1>
        <h2 className="text-3xl font-semibold mb-4">Page Not Found</h2>
        <p className="text-gray-400 mb-8 max-w-md">
          The page you're looking for doesn't exist or has been moved.
        </p>
        
        <Link to="/AddProperty">
          <button className="px-6 py-3 bg-[#002D59] hover:bg-[#034B9D] rounded-md transition">
            Go to Dashboard
          </button>
        </Link>
      </div>
    </div>
  );
}
