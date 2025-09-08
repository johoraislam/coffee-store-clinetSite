import { useLoaderData } from "react-router"
import Swal from "sweetalert2";

const UpdateCoffee = () => {
  const data = useLoaderData()
  const {_id, name, chef, supplier, taste, category, details, photo} = data;
  const handleUpdate = (event) => {
      event.preventDefault();
      const form = event.target;
      const name = form.name.value;
      const chef = form.chef.value;
      const supplier = form.supplier.value;
      const taste = form.taste.value;
      const category = form.category.value;
      const details = form.details.value;
      const photo = form.photo.value;
      const newCoffee = { name, chef, supplier, taste, category, details, photo };
      console.log(newCoffee);

      fetch(`http://localhost:5000/coffee/${_id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newCoffee),
      })
        .then((response) => response.json())
        .then((data) => {
          if (data.insertedId) {
            Swal.fire({
              title: "Success!",
              text: "Coffee updated successfully",
              icon: "success",
              confirmButtonText: "Cool",
            });
            form.reset();
          }
        })
        .catch((error) => {
          Swal.fire({
            title: "Error!",
            text: error.message || "Something went wrong!",
            icon: "error",
            confirmButtonText: "Cool",
          });
  
        });
    };
  return (
    <div className="bg-[url('./assets/more/11.png')] min-h-screen flex flex-col items-center justify-center px-4">
      {/* Back to Home */}
      <div className="w-full max-w-3xl mb-6">
        <a href="/" className="text-gray-600 hover:underline">
          ← Back to home
        </a>
      </div>

      {/* Form Container */}
      <div className="bg-[#F4F3F0] p-10 rounded-md shadow-md max-w-3xl w-full mb-8">
        <h2 className="text-3xl font-extralight text-[#374151] custom-hand text-center mb-2">
          Update Coffee
        </h2>
        <p className="text-gray-500 text-center mb-8">
          It is a long established fact that a reader will be distracted by the
          readable content of a page when looking at its layout. The point of
          using Lorem Ipsum is that it has a more-or-less normal distribution of
          letters, as opposed to using Content here.
        </p>

        {/* Form */}
        <form
          onSubmit={handleUpdate}
          className="flex flex-col gap-6 mx-auto max-w-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium">Name</label>
              <input
                type="text"
                name="name"
                defaultValue={name}
                placeholder="Enter coffee name"
                className="input-field bg-[#ffffff] px-4 py-1.5"
              />
            </div>

            {/* Chef */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium">Chef</label>
              <input
                type="text"
                name="chef"
                defaultValue={chef}
                placeholder="Enter coffee chef"
                className="input-field bg-[#ffffff] px-4 py-1.5"
              />
            </div>

            {/* Supplier */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium">Supplier</label>
              <input
                type="text"
                name="supplier"
                defaultValue={supplier}
                placeholder="Enter coffee supplier"
                className="input-field bg-[#ffffff] px-4 py-1.5"
              />
            </div>

            {/* Taste */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium">Taste</label>
              <input
                type="text"
                name="taste"
                defaultValue={taste}
                placeholder="Enter coffee taste"
                className="input-field bg-[#ffffff] px-4 py-1.5"
              />
            </div>

            {/* Category */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium">Category</label>
              <input
                type="text"
                name="category"
                defaultValue={category}
                placeholder="Enter coffee category"
                className="input-field bg-[#ffffff] px-4 py-1.5"
              />
            </div>

            {/* Details */}
            <div className="flex flex-col">
              <label className="mb-2 font-medium">Details</label>
              <input
                type="text"
                name="details"
                defaultValue={details}
                placeholder="Enter coffee details"
                className="input-field bg-[#ffffff] px-4 py-1.5"
              />
            </div>
          </div>

          {/* Photo URL (Full Width) */}
          <div className="flex flex-col md:col-span-2">
            <label className="mb-2 font-medium">Photo</label>
            <input
              type="text"
              name="photo"
              defaultValue={photo}
              placeholder="Enter photo URL"
              className="input-field bg-[#ffffff] px-4 py-1.5"
            />
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full custom-hand bg-[#D2B48C] hover:bg-[#c19a6b] text-black py-3 rounded font-extralight"
            >
              Update Coffee
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default UpdateCoffee