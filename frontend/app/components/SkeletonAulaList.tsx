export default function SkeletonAulaList() {
  return (
    <li className="p-4 bg-gray-200 shadow rounded mb-2 animate-pulse">
      <article className="flex flex-col justify-center items-center">
        <div className="bg-gray-300 h-6 w-1/2 mb-2 rounded"></div>
        <div className="bg-gray-300 h-4 w-1/4 mb-2 rounded"></div>
        <div className="mt-2 flex">
          <div className="bg-gray-300 h-8 w-24 rounded mr-2"></div>
          <div className="bg-gray-300 h-8 w-24 rounded"></div>
        </div>
      </article>
    </li>
  );
}
