export default function Cards({ item }) {
  return (
    <div className="mt-4 my-3">
      <div className="card bg-base-100 w-92 shadow-sm mx-auto hover:scale-102 transition-all duration-200 ease-in-out dark:bg-slate-900 dark:text-white dark:border">
        <figure>
          <img src={item.image} alt="Book Image" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {item.name}
            <div className="badge badge-secondary">{item.category}</div>
          </h2>
          <p>{item.title}</p>
          <div className="card-actions flex justify-between">
            <div className="badge badge-outline">${item.price}</div>
            <button className="badge badge-outline border-2 border-black hover:bg-pink-500 hover:text-white duration-200 cursor-pointer rounded-full px-2 py-1">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
