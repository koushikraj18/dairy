import { useNavigate } from "react-router-dom";
import { useTitle } from "./../hooks/useTitle";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";

export const Register = () => {
  const navigate = useNavigate();
  const {setUser} = useAuth();
  useTitle("Register");

  async function handleRegister(event){
  try{
    event.preventDefault();
    const authDetail = {
    name: event.target.name.value,
    email: event.target.email.value,
    password: event.target.password.value
    }
    const requestOptions = {
      method: "POST",
      headers: {"content-Type": "application/json"},
      body: JSON.stringify(authDetail)
    }

    const response = await fetch("http://localhost:8000/register", requestOptions);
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
      <section>
        <p className="text-2xl text-center font-semibold dark:text-slate-100 my-10 underline underline-offset-8">Register</p>
      </section>
        <form onSubmit={handleRegister} className="max-w-sm mx-auto mt-7">
        <div className="mb-6">
              <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-gray-300">Your name</label>
              <input type="name" id="name" className="bg-neutral-secondary-medium border rounded border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="your name" required autoComplete="off" />
          </div>
          <div className="mb-6">
              <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-gray-300">Your email</label>
              <input type="email" id="email" className="bg-neutral-secondary-medium border rounded border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="name@example.com" required autoComplete="off" />
          </div>
          <div className="mb-6">
              <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-gray-300">Your password</label>
              <input type="password" id="password" className="bg-neutral-secondary-medium border rounded border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" required minLength="7" />
          </div>
          <label htmlFor="remember" className="flex items-center mb-5">
           <input id="remember" type="checkbox" value="" className="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft" required />
           <p className="ms-2 text-sm font-medium text-heading select-none">I agree with the terms and conditions.</p>
         </label>
          <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Register</button>
        </form>
    </main>
  )
}
