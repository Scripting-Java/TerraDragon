import type { buildingType, game, Tile } from "../types/game"

interface buildCostCarrier{
    money:number,
    people:number,
    guards:number
}

const buildCosts = {house:{money:30,people:5,guards:1},barracks:{money:60,people:5,guards:10},office:{money:75,people:10,guards:5}}

export function getBuildCost(building:buildingType, game:game):buildCostCarrier|null{
    if(building==="townHall")
        return null
    let amt = 0
    for(const tile of game.tiles){
        if(tile.building===building)
            amt++
    }
    const money = Math.pow(1.05,amt)*buildCosts[building].money
    const people= Math.pow(1.05,amt)*buildCosts[building].people
    const guards = Math.pow(1.05,amt)*buildCosts[building].guards
    return{money,people,guards}
}

export function canBuild(building:buildingType,game:game){
    const cost = getBuildCost(building,game)
    if(!cost)
        return false
    return (game.money>=cost.money&&game.guards>=cost.guards&&game.people>=cost.people)
}

export function build(tile:Tile,building:buildingType,game:game){
    const cost=getBuildCost(building,game)
    const can = canBuild(building,game)
    if(!can||!cost||!tile.unlocked||tile.type!="plains"||tile.building!=null)
        return game
    const tiles = game.tiles.map(prev=>prev.id===tile.id ? {...prev,building,buildingLevel:1}:prev)
    return{...game,money:game.money-cost.money,people:game.people-cost.people,guards:game.guards-cost.guards,tiles}
}