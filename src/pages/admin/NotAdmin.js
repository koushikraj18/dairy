import { useNavigate } from "react-router-dom";
import Page from "../../assets/empty.jpg"

export const NotAdmin = () => {
  const navigate = useNavigate();
  return (
      <main className="min-h-[70vh] flex flex-col items-center justify-center px-6">

    <h2 className="text-4xl font-extrabold text-gray-900 mb-4 text-center">
      Restricted Access
    </h2>

    <p className="text-gray-500 text-center max-w-xl mb-8">
      This page can only be accessed by administrators.  
      If you believe this is a mistake, please contact support.
    </p>

    <div className="flex flex-col items-center">
      <img
        src={Page}
        alt="Access Restricted"
        className="w-full max-w-md h-60 object-cover rounded-2xl shadow-sm"
      />

      <button
        onClick={() => navigate("/")}
        className="inline-flex items-center gap-2 mt-10 px-8 py-3 text-lg font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-300"
      >
        Back To Home
        <i className="bi bi-house text-xl"></i>
      </button>
    </div>

</main>
  )
}
