import type { Tile, game, buildingType } from "../types/game";

interface upgradeCosts{
    money:number,
    people: number,
    guards:number
}

const upgradeStart: Record<buildingType,upgradeCosts|null> = {
    townHall: null,
    house: {money:20,people:6,guards:0},
    barracks: {money:40,people:6,guards:4},
    office: {money:50,people:10,guards:10}
}

export function getUpgradeCost(tile:Tile):upgradeCosts|null{
    if(!tile.building||!tile.unlocked||tile.buildingLevel===null)
        return null
    //base cost
    const base = upgradeStart[tile.building]
    if(!base)
        return null
    const mult = Math.pow(1.05,tile.buildingLevel)
    return{
        money: base.money*mult,
        people: Math.ceil(base.people*mult),
        guards: Math.ceil(base.guards*mult)
    }
}

export function canUpgrade(tile:Tile, game:game){
    const cost = getUpgradeCost(tile)
    if(!cost)
        return false
    return (game.money>=cost.money&&game.people>=cost.people&&game.guards>=cost.guards)
}

export function upgradeBuilding(tile:Tile,game:game):game{
    const cost = getUpgradeCost(tile)
    if(!canUpgrade(tile,game)||!cost)
        return game
    const tiles = game.tiles.map(prev=>prev.id===tile.id ? {...prev, buildingLevel: (prev.buildingLevel ?? 0)+1}:prev)
    return{...game,money:game.money-cost.money,people:game.people-cost.people,guards:game.guards-cost.guards,tiles}
}