import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import RestaurantName from "./RestaurantName";

const RestaurantMenu = () => {
  const { id } = useParams();

  const data = "Dummy data";

  const resInfo = useRestaurantMenu(id);

  const [showIndex, setShowIndex] = useState(null);

  if (resInfo === null) {
    return <Shimmer />;
  }

  return (
    <div className="text-center">
      {resInfo.map((dish, index) => (
        <div key={dish.info.id} className="font-bold my-6 text-2xl">
          <RestaurantName
            data={dish.info}
            showItems={index == showIndex ? true : false}
            setShowIndex={() => setShowIndex(showIndex === index ? null : index)}
          />
        </div>
      ))}
    </div>
  );
};

export default RestaurantMenu;
