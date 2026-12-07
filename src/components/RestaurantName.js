import RatingList from "./RatingList";

const RestaurantName = ({ data, showItems, setShowIndex }) => {
  const handleClick = () => {
    setShowIndex();
  };

  return (
    <div className="w-6/12 mx-auto my-3 bg-gray-50 shadow-lg p-4 ">
      <div
        className="flex justify-between cursor-pointer"
        onClick={handleClick}
      >
        <span>
          {data.name}({data.ratings.aggregatedRating.ratingCountV2})
        </span>
        <span>🡓</span>
      </div>

      {showItems && <RatingList items={data.ratings.aggregatedRating} />}
    </div>
  );
};

export default RestaurantName;
