import { useNavigate } from "react-router-dom";
import {useTitle} from "../../hooks/useTitle";

export const AdminPage = () => {
    useTitle("Admin Page");
    const navigate = useNavigate();

    async function handleSubmit(e) {
    e.preventDefault();

    const options = [
        {
        units: e.target["options[0][units]"].value,
        price: Number(e.target["options[0][price]"].value),
        },
        {
        units: e.target["options[1][units]"].value,
        price: Number(e.target["options[1][price]"].value),
        },
    ].filter(opt => opt.units && opt.price);

    const product = {
        id: Number(e.target.id.value),
        name: e.target.name.value,
        category: e.target.category.value,
        overview: e.target.overview.value,
        image: e.target.image.value,
        options,
    };
    // eslint-disable-next-line
    const res = await fetch("http://localhost:8000/products", {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify(product)
    });
    navigate("/");
    }

  return (
    <main>

    <div id="crud-modal" tabIndex="-1" className="mt-5 overflow-y-auto  top-0 right-0 left-0 z-50 w-full md:inset-0 h-modal md:h-full justify-center items-center flex">
        <div className="relative p-4 w-full max-w-md max-h-full">
            <div className="relative bg-neutral-primary-soft border border-default rounded-base shadow-sm p-4 md:p-6">
                <div className="flex items-center justify-between border-b border-default pb-4 md:pb-5">
                    <h3 className="text-lg font-medium text-heading">
                        Create new product
                    </h3>
                    <button type="button" className="text-body bg-transparent hover:bg-neutral-tertiary hover:text-heading rounded-base text-sm w-9 h-9 ms-auto inline-flex justify-center items-center" data-modal-hide="crud-modal">
                        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18 17.94 6M18 18 6.06 6"/></svg>
                        <span className="sr-only">Close modal</span>
                    </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 grid-cols-2 py-4 md:py-6">
                        <div className="col-span-2">
                            <label htmlFor="name" className="block mb-2.5 text-sm font-medium text-heading">Name</label>
                            <input type="text" name="name" id="name" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Type product name" required/>
                        </div>
                        <div className="col-span-2">
                            <label htmlFor="image" className="block mb-2.5 text-sm font-medium text-heading">Image URL</label>
                            <input type="url" name="image" id="image" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Type image URL" required/>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                            <label htmlFor="id" className="block mb-2.5 text-sm font-medium text-heading">product Id</label>
                            <input type="number" name="id" id="id" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="id" required=""/>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                            <label htmlFor="category" className="block mb-2.5 text-sm font-medium text-heading">Category</label>
                            <select id="category" name="category" className="block w-full px-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand px-3 py-2.5 shadow-xs placeholder:text-body">
                                <option select="">Select category</option>
                                <option value="milk">Milk</option>
                                <option value="curd">Curd</option>
                                <option value="butter">Butter</option>
                                <option value="paneer">Paneer</option>
                                <option value="flavored milk">Flavored Milk</option> 
                                <option value="ice cream">Ice Cream</option>
                            </select>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                            <label htmlFor="options" className="block mb-2.5 text-sm font-medium text-heading">Options</label>
                            <div className="flex flex-wrap gap-2">
                              <input type="text" name="options[0][units]" placeholder="120ml" />
                              <input type="number" name="options[0][price]" placeholder="24" />

                              <input type="text" name="options[1][units]" placeholder="250ml" />
                              <input type="number" name="options[1][price]" placeholder="45"/>
                            </div>
                        </div>
                        <div className="col-span-2">
                            <label htmlFor="overview" className="block mb-2.5 text-sm font-medium text-heading">Product Overview</label>
                            <input id="overview" className="block bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full p-3.5 shadow-xs placeholder:text-body" placeholder="Write product overview here"></input>                    
                        </div>
                    </div>
                    <div className="flex items-center space-x-4 border-t border-default pt-4 md:pt-6">
                        <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 rounded-lg text-lg px-5 py-2.5 mr-2 mb-2 focus:outline-none">
                            Add new product
                        </button>
                    </div>
                </form>
            </div>
        </div>
   </div> 
 </main>
  )
}
