import { useLoaderData } from "react-router";

const CoffeeDetails = () => {
  const data = useLoaderData();
  const { _id, name, chef, supplier, taste, category, details, photo } = data;
  return (
    <div className="bg-[url('./assets/more/11.png')] min-h-screen flex items-center bg-cover bg-center py-10">
      <div className="flex justify-between items-center bg-[#F4F3F0] p-6 rounded-lg my-auto w-8/12 mx-auto">
        <div>
          <img
            src={photo}
            alt={name}
            className="w-full h-44 object-cover rounded-xl mb-4"
          />
        </div>

        <div>
          <h3 className="text-4xl text-amber-900 custom-hand">Niceties</h3>
          <p className=" font-bold text-gray-800 mb-1">{name}</p>
          <p className="text-sm text-gray-500 mb-2">
            Chef: {chef || "Unknown"}
          </p>
          <p className="text-sm text-gray-500 mb-2">
            Price: {details || "Unknown"}
          </p>
          <p className="text-sm text-gray-500 mb-2">
            Supplier: {supplier || "Unknown"}
          </p>
          <p className="text-sm text-gray-500 mb-2">
            Taste: {taste || "Unknown"}
          </p>
          <p className="text-sm text-gray-500 mb-2">
            Category: {category || "Unknown"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CoffeeDetails;
