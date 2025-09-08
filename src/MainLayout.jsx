import { useLoaderData} from "react-router";
import Header from "./Header";
import CoffeeCard from "./CoffeeCard";
import { useState } from "react";
import Navbar from "./Navbar";

const MainLayout = () => {
  const loadedCoffees = useLoaderData();
  const [coffeeList, setCoffeeList] = useState(loadedCoffees);
  console.log(loadedCoffees);
  return (
    <div>
      <Navbar></Navbar>
      <Header />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mx-auto max-w-7xl">
        {coffeeList.map((coffee) => (
          <CoffeeCard key={coffee._id} coffee={coffee} coffeeList={coffeeList} setCoffeeList={setCoffeeList} />
        ))}
      </div>
    </div>
  );
};

export default MainLayout;
