import { Memory } from './types';
import memory1 from './assets/P2_1.jpg';
import memory2 from './assets/P2_6.jpg';
import memory3 from './assets/P2_5.jpg';
import memory4 from './assets/P2_4.jpg';
import memory5 from './assets/P2_3.webp';
import memory6 from './assets/P2_22.jpg';
import frontImage from './assets/P1_1.jpg';
import backImage from './assets/P1_2.jpg';
import profileImage from './assets/P3_1.jpg';

// Preload all images into browser cache on first load
const ALL_IMAGES = [
  memory1, memory2, memory3, memory4, memory5, memory6,
  frontImage, backImage, profileImage,
];

export function preloadImages(): void {
  ALL_IMAGES.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

// Run immediately when this module is imported
preloadImages();

export const MEMORIES: Memory[] = [
  {
    id: 1,
    image: memory1,
    title: '一切的开始...',
    date: '1月19号2024, 马六甲',
    animation: { rotate: [0, -10, 10, 0], scale: [1, 1.1, 1] }
  },
  {
    id: 2,
    image: memory2,
    title: '一切的开始...',
    date: '3月10号2024, 雪兰莪',
    animation: { y: [0, -20, 0], rotate: [0, 5, 0] }
  },
  {
    id: 3,
    image: memory3,
    title: '一起度过的第一个斋月',
    date: '3月31号2024, 马六甲',
    animation: { scale: [1, 0.9, 1.1, 1], rotate: [0, -5, 5, 0] }
  },
  {
    id: 4,
    image: memory4,
    title: '欢乐时光',
    date: '5月1号2024, 马六甲',
    animation: { x: [0, -15, 15, 0], y: [0, -10, 0] }
  },
  {
    id: 5,
    image: memory5,
    title: '第二次情人节',
    date: '2月14号2025, 马六甲 ',
    animation: { rotateY: [0, 180, 360], scale: [1, 1.05, 1] }
  },
  {
    id: 6,
    image: memory6,
    title: '庆祝圣诞节',
    date: '12月25号2025, 槟城',
    animation: { rotateZ: [0, -15, 15, 0], scale: [1, 1.15, 1] }
  }
];
