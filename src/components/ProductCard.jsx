const ProductCard = ({ product }) => {
  return (
    <div className="group overflow-hidden rounded-[2rem] bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_70px_rgba(15,23,42,0.12)]">
      <div className="relative overflow-hidden bg-slate-50 p-6">
        <img
          src={product.image}
          alt={product.title}
          className="mx-auto h-60 w-full max-w-[280px] object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-4 p-6">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{product.category}</p>
          <h4 className="mt-3 text-lg font-semibold text-slate-900">{product.title}</h4>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xl font-semibold text-slate-900">{product.price}</span>
          <button className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
