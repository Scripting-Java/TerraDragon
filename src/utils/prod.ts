import type { game, Tile } from "../types/game";
import { getBoosts } from "./boost";
export type prodType = "money"|"people"|"guards"
export type resType = "wood"|"stone"|"fish"

interface specificProd{
    prod:prodType,
    amt:number
}
interface specificRes{
    res:resType,
    amt:number    
}

export function getBuildingProd(tile:Tile){
    const empty = {money:0, people:0, guards:0}
    if(!tile.unlocked||!tile.building)
        return empty
    const level = tile.buildingLevel ?? 1
    const mult = 1+0.12*(level-1)
    if(tile.building === "office")
        return {money:mult, people:0, guards:0}
    if(tile.building==="house")
        return{money:0,people:0.2*mult,guards:0}
    if(tile.building==="barracks")
        return{money:0,people:0,guards:0.1*mult}
    return empty
}

export function getResourceProd(tile:Tile){
    if(!tile.unlocked||tile.type!=="resource")
        return{wood:0,stone:0,fish:0}
    if(tile.resource==="forest")
        return{wood:0.5,stone:0,fish:0}
    if(tile.resource==="mountain")
        return{wood:0,stone:0.25,fish:0}
    if(tile.resource==="lake")
        return{wood:0,stone:0,fish:0.25}
    return{wood:0,stone:0,fish:0}
}

export function getProd(game:game):game{
    let money = 0
    let people = 0 
    let guards = 0
    let wood = 0
    let stone = 0
    let fish = 0
    const boost = getBoosts(game.tiles)
    for(const tile of game.tiles){
        const prod = getBuildingProd(tile)
        money+=prod.money
        people+=prod.people
        guards+=prod.guards        
        const res = getResourceProd(tile)
        wood+=res.wood
        stone+=res.stone
        fish+=res.fish
    }
    money*=boost.money*game.dragon.buffs.money
    people*=boost.people*game.dragon.buffs.people
    guards*=boost.guards*game.dragon.buffs.guards
    wood*=boost.wood*game.dragon.buffs.wood
    stone*=boost.stone*game.dragon.buffs.stone
    fish*=boost.fish*game.dragon.buffs.fish
    return{...game,money:game.money+money, people:game.people+people,guards:game.guards+guards, resources:{wood:game.resources.wood+wood,stone:game.resources.stone+stone,fish:game.resources.fish+fish}}
}

export function getSpecificProd(tile:Tile, game:game):specificProd|null{
    const prod = getBuildingProd(tile)
    const boost = getBoosts(game.tiles)
    if(prod.guards!=0)
        return{prod:"guards",amt:prod.guards*boost.guards*game.dragon.buffs.guards}
    if(prod.money!=0)
        return{prod:"money",amt:prod.money*boost.money*game.dragon.buffs.money}
    if(prod.people!=0)
        return{prod:"people",amt:prod.people*boost.people*game.dragon.buffs.people}
    return null
}

export function getSpecificRes(tile:Tile, game:game):specificRes|null{
    const res = getResourceProd(tile)
    const boost = getBoosts(game.tiles)
    if(res.wood!=0)
        return{res:"wood",amt:res.wood*boost.wood*game.dragon.buffs.wood}
    if(res.stone!=0)
        return{res:"stone",amt:res.stone*boost.stone*game.dragon.buffs.stone}
    if(res.fish!=0)
        return{res:"fish",amt:res.fish*boost.fish*game.dragon.buffs.fish}
    return null
}

export function getInstantaneousProd(game:game){
    const boost = getBoosts(game.tiles)
    let money = 0
    let people = 0 
    let guards = 0
    for(const tile of game.tiles){
        const prod = getBuildingProd(tile)
        money+=prod.money
        people+=prod.people
        guards+=prod.guards        
    }
    money*=boost.money*game.dragon.buffs.money
    people*=boost.people*game.dragon.buffs.people
    guards*=boost.guards*game.dragon.buffs.guards
    return{money,people,guards}
}

export function getInstantaneousRes(game:game){
    const boost = getBoosts(game.tiles)
    let wood = 0
    let stone = 0
    let fish = 0
    for(const tile of game.tiles){
        const res = getResourceProd(tile)
        wood+=res.wood
        stone+=res.stone
        fish+=res.fish
    }
    wood*=boost.wood*game.dragon.buffs.wood
    stone*=boost.stone*game.dragon.buffs.stone
    fish*=boost.fish*game.dragon.buffs.fish
    return{wood,stone,fish}
}