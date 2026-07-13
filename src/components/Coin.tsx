import { useState } from "react"
import type { CoinInterface } from "../interfaces/Coin"
import { Link } from "react-router-dom"

const Coin = ({id, name, symbol, current_price, price_change_percentage_24h, image}: CoinInterface) => {
    
    const [isFavorite, setIsFavorite] = useState<boolean>(() => {
        const favorites = JSON.parse(localStorage.getItem("favorites") || "[]")
        return favorites.includes(id)
    })

    const  handleFavorites = () => {
        const favorites = JSON.parse(localStorage.getItem("favorites") || "[]")
        const newIsFavorite = !isFavorite
        setIsFavorite(newIsFavorite)
        localStorage.setItem("favorites", JSON.stringify(newIsFavorite ? [...favorites, id] : favorites.filter((coinId: string) => coinId !== id)))
    }
    
    return(
        <tr className="border-b border-gray-100 even:bg-gray-50 hover:bg-blue-50 transition-colors">
            <td className="px-4 py-3 text-sm text-gray-800">{id}</td>
            <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                    <Link to={`/coin/${id}`} className="flex items-center gap-3">
                        <img src={image} alt={symbol} className="w-10 h-10 rounded-full" />
                        <div className="flex flex-col">
                            <span className="font-semibold text-gray-800">{name}</span>
                            <span className="text-sm text-gray-500">{symbol}</span>
                        </div>
                    </Link>
                </div>
            </td>
            <td className="px-4 py-3 text-sm text-gray-800 font-medium">${current_price}</td>
            <td className={`px-4 py-3 text-sm font-semibold ${price_change_percentage_24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {price_change_percentage_24h.toFixed(2)}%
            </td>
            <td className="px-4 py-3">
                <button
                    onClick={handleFavorites}
                    className={`px-3 py-1.5 text-sm font-medium rounded-md border transition-colors 
                        ${ isFavorite
                        ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100'
                        : 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100'
                    }`}
                >
                {isFavorite ? 'Quitar de favoritos' : 'Agregar a Favoritos'}
                </button>
            </td>
        </tr>
    )
}

export default Coin