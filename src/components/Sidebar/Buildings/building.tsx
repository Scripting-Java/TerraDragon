import type { buildingType, game, Tile } from "../../../types/game";
import { canBuild, getBuildCost } from "../../../utils/build";
import { formatMoney, formatNumber } from "../../../utils/formatter";

interface building {
    game: game,
    selected: Tile | null,
    build: (building: buildingType) => void
}

const buildTypes: buildingType[] = ["house", "barracks", "office"]

export function Buildings({ game, selected, build }: building) {
    let tile = false
    if (selected !== null && selected.unlocked && selected.type === "plains" && selected.building === null)
        tile = true

    return (
        <div>
            <h2>Buildings</h2>
            {!selected && <p>Select an empty plains tile first!</p>}
            {selected && !selected.unlocked && <p>Select an unlocked empty plains tile first!</p>}
            {buildTypes.map(type => {
                const cost = getBuildCost(type, game)
                if (!cost)
                    return null
                return (
                    <div key={type}>
                        <details>
                        <summary>
                        {type.substring(0,1).toUpperCase()+type.substring(1,type.length)} Cost:
                        </summary>
                        <p>Money: ${formatMoney(cost.money)}</p>
                        <p>People: {formatNumber(cost.people)}</p>
                        <p>Guards: {formatNumber(cost.guards)}</p>
                        <button disabled={!tile||!canBuild(type,game)} onClick={()=>build(type)}>Build</button>
                        </details>
                    </div>
                )
            })}
        </div>
    )
}