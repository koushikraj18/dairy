import { useNavigate } from "react-router-dom";
import { useTitle } from "./../hooks/useTitle";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";

export const Login = () => {
  const navigate = useNavigate();
  const {setUser} = useAuth();
  useTitle("Login");

  async function handleLogin(e){
  try{
    e.preventDefault();
    const authDetail = {
      email: e.target.email.value,
      password: e.target.password.value
    }
    const requestOptions ={
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(authDetail)
    }
    const response = await fetch("http://localhost:8000/login", requestOptions);
    const data = await response.json();
    data.accessToken ? navigate("/products") : toast.error(data);

    if(data.accessToken){
        sessionStorage.setItem("token", JSON.stringify(data.accessToken));
        sessionStorage.setItem("uid", JSON.stringify(data.user.id));
        localStorage.setItem("user", JSON.stringify(data.user));
        setUser(data.user); 
      }
    }catch(error){
      toast.error(error.message);
    }
}

  return (
    <main>
      <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-20 text-center underline">Login</h2>
      <form onSubmit={handleLogin} className="max-w-sm mx-auto mt-7">
        <div className="mb-5">
          <label htmlFor="email" className="block mb-1.5 text-sm font-medium text-heading">Your email</label>
          <input type="email" id="email" className="bg-neutral-secondary-medium border rounded border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="name@example.com" required />
        </div>
        <div className="mb-5">
          <label htmlFor="password" className="block mb-1.5 text-sm font-medium text-heading">Your password</label>
          <input type="password" id="password" className="bg-neutral-secondary-medium border rounded border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="••••••••" required />
        </div>
        <button type="submit" className="text-white bg-blue-600 box-border rounded border border-transparent hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Login</button>
      </form>
    </main>
  )
}
