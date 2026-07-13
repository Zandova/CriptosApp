import { CircleDollarSign, ListSortAscending, MoveDown, MoveUp, NotebookTabs, Star } from "lucide-react"
import type { CoinInterface } from "../interfaces/Coin"
import Coin from "./Coin"

const CoinsTable = ({ coins }: { coins: CoinInterface[] }) => {
    return (
        <table className="w-full border-collapse bg-white rounded-lg overflow-hidden shadow-sm">
                <thead className="bg-gray-100 border-b-2 border-gray-200">
                    <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider flex items-center gap-1"><ListSortAscending />Orden</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"><div className="flex items-center gap-1">
                        <NotebookTabs />Nombre</div></th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider flex items-center gap-1"><CircleDollarSign />Precio</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"><div className="flex items-center gap-1">
                        <MoveUp /><MoveDown />Cambio</div></th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider flex items-center gap-1"><Star />Favoritos</th>
                    </tr>
                </thead>
                <tbody>
                    {coins.map(coin => (
                    <Coin
                        id={coin.id}
                        key={coin.id}
                        name={coin.name}
                        symbol={coin.symbol}
                        current_price={coin.current_price}
                        price_change_percentage_24h={coin.price_change_percentage_24h}
                        image={coin.image}
                    />
                    ))}
                </tbody>
            </table>
    )
}

export default CoinsTable