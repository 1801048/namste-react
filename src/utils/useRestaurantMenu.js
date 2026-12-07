import { useEffect, useState } from "react";

const useRestaurantMenu = (id) => {
  const [resInfo, setResInfo] = useState(null);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    const data = await fetch(
      `https://www.swiggy.com/dapi/restaurants/search/v3?lat=18.67660&lng=73.89550&str=${encodeURIComponent(id)}&trackingId=undefined&submitAction=SUGGESTION&queryUniqueId=044600ef-efe2-8203-6b58-74233dec3201&metaData=%7B%22type%22%3A%22DISH%22%2C%22data%22%3A%7B%22vegIdentifier%22%3A%22NA%22%2C%22cloudinaryId%22%3A%22Autosuggest%2FTop%2520200%2520queries%2FPizza.png%22%2C%22dishFamilyId%22%3A%22846647%22%2C%22dishFamilyIds%22%3A%5B%22846647%22%5D%7D%2C%22businessCategory%22%3A%22SWIGGY_FOOD%22%2C%22displayLabel%22%3A%22Dish%22%7D`,
    );

    const json = await data.json();
    console.log(json);

    const dishes =
      json?.data?.cards?.[1]?.groupedCard?.cardGroupMap?.DISH?.cards?.[2]?.card
        ?.card?.dishes ?? [];

    console.log("Dishes:", dishes);
    setResInfo(dishes);
  };

  return resInfo;
};

export default useRestaurantMenu;
