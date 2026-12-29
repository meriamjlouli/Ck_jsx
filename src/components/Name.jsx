import  product from '../Product.js';
const Name = () => {
    return (
        <div className="space-y-1.5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-800">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
        Papeterie
        </span>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                {product.name}
            </h1>
        </div>
    )
}
export default Name;