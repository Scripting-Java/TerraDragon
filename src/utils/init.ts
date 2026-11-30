import type { game } from "../types/game";
import { egg } from "./dragon";
import { tiles } from "./world";

export const starting: game = {
    tiles: tiles,
    money:10,
    people:5,
    guards:2,
    resources:{
        wood:0,
        stone:0,
        fish:0
    },
    dragon:egg
}
