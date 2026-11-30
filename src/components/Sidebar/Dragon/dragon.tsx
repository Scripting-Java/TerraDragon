import type { game } from "../../../types/game";
import { formatMoney, formatNumber } from "../../../utils/formatter";
import "./dragon.css"
interface dragon {
    game: game
}

function formatDragonPercent(value: number) {
    const percent = Math.round((value - 1) * 100)
    if (percent > 0)
        return `+${percent}%`
    else if (percent < 0)
        return `${percent}%`
    else
        return `${percent}%`
}

export function Dragon({ game }: dragon) {
    const dragon = game.dragon
    return (
        <div className="dragonPanel">
            <h2>Dragon</h2>
            <img></img>
            <h3>{dragon.growth.substring(0, 1).toUpperCase() + dragon.growth.substring(1, dragon.growth.length)}</h3>
            <p>Level: {dragon.level}</p>

            <details>
                <summary>Materials</summary>
                <p>Wood:{formatMoney(game.resources.wood)}/{formatMoney(dragon.needs.wood)}</p>
                <p>Stone:{formatMoney(game.resources.stone)}/{formatMoney(dragon.needs.stone)}</p>
                <p>Fish:{formatNumber(game.resources.fish)}/{formatNumber(dragon.needs.fish)}</p>
                <p>Money:{formatMoney(game.money)}/{formatMoney(dragon.needs.money)}</p>
                <p>Guards:{formatNumber(game.guards)}/{formatNumber(dragon.needs.guards)}</p>
                <p>People:{formatNumber(game.people)}/{formatNumber(dragon.needs.people)}</p>
            </details>

            <details>
                <summary>Buffs</summary>
                <p>Money:{formatDragonPercent(dragon.buffs.money)}</p>
                <p>People:{formatDragonPercent(dragon.buffs.people)}</p>
                <p>Guards:{formatDragonPercent(dragon.buffs.guards)}</p>
                <p>Wood:{formatDragonPercent(dragon.buffs.wood)}</p>
                <p>Stone:{formatDragonPercent(dragon.buffs.stone)}</p>
                <p>Fish:{formatDragonPercent(dragon.buffs.fish)}</p>
            </details>
        </div>
    )
}