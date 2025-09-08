import { FaEye, FaPen } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import {  Link } from "react-router";
import Swal from "sweetalert2";

const CoffeeCard = ({ coffee, coffeeList, setCoffeeList }) => {
  const { _id, name, chef, details, photo } = coffee;

  if (!coffee) {
    return <div className="text-red-500">No coffee data</div>;
  }

  const handleDelete = (_id) => {
    console.log("Delete coffee with ID:", _id);
    // Implement delete functionality here

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:5000/coffee/${_id}`, {
          method: "DELETE",
        })
        .then(res => res.json())
        .then(data => {
          if (data.deletedCount > 0) {
            Swal.fire({
              title: "Deleted!",
              text: "Your coffee has been deleted.",
              icon: "success",
            });
            const remaining = coffeeList.filter(cof => cof._id !== _id);
            setCoffeeList(remaining);
          }
        });
      }
    });
  };

  return (
    <div className="bg-white shadow-md rounded-2xl p-4 hover:shadow-xl transition-shadow duration-300">
      <div className="flex justify-between items-center">
        <div>
          <img
            src={photo}
            alt={name}
            className="w-full h-44 object-cover rounded-xl mb-4"
          />
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-1">{name}</h2>
          <p className="text-sm text-gray-500 mb-2">
            Chef: {chef || "Unknown"}
          </p>
          <p className="text-sm text-gray-500 mb-2">
            Price: {details || "Unknown"}
          </p>
        </div>

        <div className="join join-vertical">
          <Link to={`/coffeeDetails/${_id}`} className="btn join-item bg-[#d2b48c] text-white">
            <FaEye />
          </Link>
          <Link to={`/updateCoffee/${_id}`} className="btn join-item bg-black text-white">
            <FaPen />
          </Link>
          <button
            onClick={() => handleDelete(_id)}
            className="btn join-item bg-red-500 text-white"
          >
            <MdDeleteForever />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CoffeeCard;
