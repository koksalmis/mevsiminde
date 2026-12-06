import type { Recipe } from "../recipe-types";
import { recipesPart1 } from "./part1";
import { recipesPart2 } from "./part2";
import { recipesPart3 } from "./part3";

export const recipesTr: Record<string, Recipe> = { ...recipesPart1, ...recipesPart2, ...recipesPart3 };
