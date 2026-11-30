import type { game } from "../../../types/game";
import { formatMoney, formatNumber } from "../../../utils/formatter";
import "./dragon.css"
import dragonegg from "../../../assets/dragonegg.png"
import hatchling from "../../../assets/hatchling.png"
import young from "../../../assets/young.png"
import adult from "../../../assets/adult.png"
import { canGrowDragon, nextDragon, type dragonGrowth } from "../../../utils/dragon";
interface dragon {
    game: game
    grow:()=>void
}

function getDragonImg(growth:dragonGrowth){
    if(growth==="egg")
        return dragonegg
    if(growth==="young")
        return young
    if(growth==="hatchling")
        return hatchling
    if(growth==="adult")
        return adult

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

export function Dragon({ game,grow }: dragon) {
    const dragon = game.dragon
    const needs = nextDragon(game.dragon)?.needs
    return (
        <div className="dragonPanel">
            <h2>Dragon</h2>
            <img src={getDragonImg(game.dragon.growth)}></img>
            <h3>{dragon.growth.substring(0, 1).toUpperCase() + dragon.growth.substring(1, dragon.growth.length)}</h3>
            <p>Level: {dragon.level}</p>

            {needs?(
            <details>
                <summary>Materials</summary>
                <p>Wood:{formatMoney(game.resources.wood)}/{formatMoney(needs.wood)}</p>
                <p>Stone:{formatMoney(game.resources.stone)}/{formatMoney(needs.stone)}</p>
                <p>Fish:{formatNumber(game.resources.fish)}/{formatNumber(needs.fish)}</p>
                <p>Money:{formatMoney(game.money)}/{formatMoney(needs.money)}</p>
                <p>Guards:{formatNumber(game.guards)}/{formatNumber(needs.guards)}</p>
                <p>People:{formatNumber(game.people)}/{formatNumber(needs.people)}</p>
            </details>
            ): <p>Your Dragon Is All Grown Up!</p>}
            <details>
                <summary>Buffs</summary>
                <p>Money:{formatDragonPercent(dragon.buffs.money)}</p>
                <p>People:{formatDragonPercent(dragon.buffs.people)}</p>
                <p>Guards:{formatDragonPercent(dragon.buffs.guards)}</p>
                <p>Wood:{formatDragonPercent(dragon.buffs.wood)}</p>
                <p>Stone:{formatDragonPercent(dragon.buffs.stone)}</p>
                <p>Fish:{formatDragonPercent(dragon.buffs.fish)}</p>
            </details>
            {needs?(
            <button className="dragButton" onClick={grow} disabled={!canGrowDragon(game)}>Grow Dragon!</button>
            ):null}
        </div>
    )
}