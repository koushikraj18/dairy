import { Card } from "flowbite-react";
import { useNavigate } from "react-router-dom";


export const Category = () => {
    const card = [
        {
          name: "Milk Products",
          image: "https://media.istockphoto.com/id/1222018207/photo/pouring-milk-into-a-drinking-glass.webp?a=1&b=1&s=612x612&w=0&k=20&c=bmxPDO6cZ2RPHXhopZtuhAMLu6qv9aAHEQIV6GBZ2R0=",
          category: "milk"
        },
        {
            name: "Ice Creams",
            image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a",
            category: "ice cream"
        },
        {
            name: "Cheese Products",
            image: "https://images.unsplash.com/photo-1683314573422-649a3c6ad784",
            category: "cheese"
        },
        {
            name: "Flavoured Milk",
            image: "https://media.istockphoto.com/id/170169190/photo/a-cinnamon-chocolate-and-strawberry-smoothie.webp?a=1&b=1&s=612x612&w=0&k=20&c=fDjfCJtcd0iNn_HF7PZsFZog7kcpl21Jp8JTVgogQps=",
            category: "flavored milk"
        },
        {
            name: "Curd",
            image: "https://images.unsplash.com/photo-1633383718081-22ac93e3db65",
            category: "curd"
        },
        {
            name: "Butter",
            image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d",
            category: "butter"
        },
        {
            name: "Paneer",
            image: "https://media.istockphoto.com/id/1460543157/photo/fry-pepper-paneer.webp?a=1&b=1&s=612x612&w=0&k=20&c=Z1O8AOPgCvMoHhA64nCyJxi2OcqKj4xGX2jR2as1SnI=",
            category: "paneer"
        },
        {
            name:"Special",
            image:"https://images.unsplash.com/photo-1630409346699-79481a79db52",
            category: "pure"
        }

    ];
    const navigate = useNavigate();

    function handle(category){
        navigate(`/products?category=${category}`);       
    }
  return (
    <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Categories</h2>
        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">
            {card.map((item,idx) => (
                <Card key={idx} className="max-w-sm" imgAlt={item.name}
                imgSrc={item.image}>

                <h5 className="text-2xl font-bold tracking-tight text-gray-900 text-center">
                    {item.name}
                </h5>
                <button onClick={() =>handle(item.category)} className=" py-2 text-md font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800">Explore</button>
                </Card>
            ))}
        </div>
    </div>
  )
}
