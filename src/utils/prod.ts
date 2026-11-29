import type { game, Tile } from "../types/game";
export type prodType = "money"|"people"|"guards"

interface prod{
    money:number,
    people:number,
    guards:number
}
interface specificProd{
    prod:prodType,
    amt:number
}

export function getBuildingProd(tile:Tile){
    const empty = {money:0, people:0, guards:0}
    if(!tile.unlocked||!tile.building)
        return empty
    const level = tile.buildingLevel ?? 1
    if(tile.building === "office")
        return {money:level, people:0, guards:0}
    if(tile.building==="house")
        return{money:0,people:0.2*level,guards:0}
    if(tile.building==="barracks")
        return{money:0,people:0,guards:0.1*level}
    return empty
}

export function getProd(game:game):game{
    let money = 0
    let people = 0 
    let guards = 0
    for(const tile of game.tiles){
        const prod = getBuildingProd(tile)
        money+=prod.money
        people+=prod.people
        guards+=prod.guards        
    }
    return{...game,money:game.money+money, people:game.people+people,guards:game.guards+guards}
}

export function getSpecificProd(tile:Tile):specificProd|null{
    const prod = getBuildingProd(tile)
    if(prod.guards!=0)
        return{prod:"guards",amt:prod.guards}
    if(prod.money!=0)
        return{prod:"money",amt:prod.money}
    if(prod.people!=0)
        return{prod:"people",amt:prod.people}
    return null
}

export function getInstantaneousProd(game:game){
    let money = 0
    let people = 0 
    let guards = 0
    for(const tile of game.tiles){
        const prod = getBuildingProd(tile)
        money+=prod.money
        people+=prod.people
        guards+=prod.guards        
    }
    return{money,people,guards}
}