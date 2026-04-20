const SkeletonCard = ({ className = "w-full aspect-[2/3]" }) => {
  return (
    <div className={`bg-gray-800 animate-pulse rounded-lg flex-shrink-0 ${className}`} />
  );
};
export default SkeletonCard;
