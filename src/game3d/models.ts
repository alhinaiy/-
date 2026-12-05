import * as THREE from 'three';
import { BuildingType, TroopTypeInfo, HeroInfo } from '../types/game';
import {
  createBuildingModel,
  createTree,
  createRock,
  createHeroModel,
  createTroopModel,
  GameMaterials
} from '../utils/Models';

export * from '../utils/Models';

export function createBuildingMesh(type: BuildingType, level: number = 1): THREE.Group {
  return createBuildingModel(type, level);
}

export function createObstacleMesh(type: 'tree' | 'rock' | 'ruin' | 'ancient_shrine'): THREE.Group {
  if (type === 'tree') {
    return createTree();
  }
  return createRock();
}

export function createTroopMesh(troop: TroopTypeInfo): THREE.Group {
  return createTroopModel(troop.id || troop.name);
}

export function createHeroMesh(hero: HeroInfo): THREE.Group {
  return createHeroModel(hero.id || hero.name);
}
