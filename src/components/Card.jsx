import { Link } from 'react-router-dom';
import { useDarkmode } from '../stores/darkmodeStore';

const Card = ({ product }) => {
      const {isDarkmodeEnabled} = useDarkmode()

    return (
        <Link to={`/details/${product._id}`}>
            <div className={`${isDarkmodeEnabled ? "text-white" : "text-black"} relative min-w-[300px] w-full border border-gray-300 p-4 rounded-lg shadow-lg`}>
                <img className="w-full h-[200px] object-contain" src={product.image ? product.image : product.images[0]} alt="" />
                <h2 className="text-2xl font-semibold mt-3">{product.title}</h2>
                <p className="my-4">{product.description}</p>
                <p className="text-red-600 font-medium">{product.currency}{product.price}</p>
                <div className="absolute -bottom-2 right-3 w-fit flex justify-center items-center gap-5 py-5">
                </div>
            </div>
        </Link>
    )
}

export default Card