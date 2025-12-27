import { useNavigate } from "react-router-dom";
import Page from "../../assets/empty.jpg"

export const NotAdmin = () => {
  const navigate = useNavigate();
  return (
    <main>
      <h2 className="text-3xl my-8 font-bold text-gray-900 mb-6 text-center">This page can only be accessed by administrators.</h2>
      <div className='flex flex-col items-center mt-2'>
          <img className="rounded-t-lg m-auto w-300 h-60 object-cover" src={Page} alt="Page Not Found" />
          <button onClick={() => navigate("/")} className="inline-flex items-center py-3 px-7 mt-10 text-lg font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800">Back To Home<i className="ml-3 bi bi-house"></i></button>
      </div>
    </main>
  )
}
