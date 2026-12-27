import {buildOldEstate} from './old-estate.js';
export const MAP_REGISTRY={oldEstate:{id:'oldEstate',name:'The Old Estate',create:buildOldEstate}};
export function loadMap(scene,id='oldEstate'){const entry=MAP_REGISTRY[id];if(!entry)throw new Error('Unknown map: '+id);return {...entry,world:entry.create(scene)};}
