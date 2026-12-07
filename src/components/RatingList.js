const RatingList = ({ items }) => {
  return (
    <div className="p-2 m-2 border-gray-200 border-b-2 text-left text-2xl">
      <span>{items.rating}</span>
      <span>{items.ratingCount}</span>
      <p className="text-xs text-pretty">I am shubham and iam from karad and currently living in pune</p>
    </div>
  );
};

export default RatingList;