import { useContext } from "react";
import { CDN_URL } from "../utils/constants";
import UserContext from "../utils/userContext";

const RestaurantCard = (props) => {
  const { resData } = props;
  const {loggedInUser} = useContext(UserContext);

  const { name, price, ratings } = resData.info;

  const rating = ratings?.aggregatedRating?.rating;

  return (
    <div className="m-4 p-4 w-[250px] rounded-lg bg-gray-50 hover:bg-amber-100">
      <h3 className="font-bold py-4 text-lg">{name}</h3>
      <h4>Price: ₹{price / 100}</h4>
      <h4>Rating: {rating || "Not rated"}</h4>
      <h4>User: {loggedInUser}</h4>
    </div>
  );
};

export const withVegLabel = (RestaurantCard) => {
  return (props) => {
    return (
      <div>
        <label className="absolute bg-black text-white m-2 p-2 rounded-lg">Veg</label>
        <RestaurantCard {...props}/>
      </div>
    )
  }
}

export default RestaurantCard;