import { Animal, Question } from './types';

// Import animal SVGs
import cheetaImg from './assets/cheeta.svg';
import crocodileImg from './assets/crocodile.svg';
import elephantImg from './assets/elephant.svg';
import giraffeImg from './assets/giraffe.svg';
import gorillaImg from './assets/gorilla.svg';
import hippoImg from './assets/hippo.svg';
import lionImg from './assets/lion.svg';
import monkeyImg from './assets/monkey.svg';
import ostrichImg from './assets/ostrich.svg';
import rhinoImg from './assets/rhino.svg';
import snakeImg from './assets/snake.svg';
import tigerImg from './assets/tiger.svg';
import tortoiseImg from './assets/tortoise.svg';
import toucanImg from './assets/toucan.svg';
import zebraImg from './assets/zebra.svg';

export const animals: Record<string, Animal> = {
  lion: { name: 'Lion', image: lionImg, isCarnivore: true },
  elephant: { name: 'Elephant', image: elephantImg, isCarnivore: false },
  giraffe: { name: 'Giraffe', image: giraffeImg, isCarnivore: false },
  zebra: { name: 'Zebra', image: zebraImg, isCarnivore: false },
  hippo: { name: 'Hippopotamus', image: hippoImg, isCarnivore: false },
  rhino: { name: 'Rhinoceros', image: rhinoImg, isCarnivore: false },
  cheetah: { name: 'Cheetah', image: cheetaImg, isCarnivore: true },
  tiger: { name: 'Tiger', image: tigerImg, isCarnivore: true },
  monkey: { name: 'Monkey', image: monkeyImg, isCarnivore: false },
  ostrich: { name: 'Ostrich', image: ostrichImg, isCarnivore: false },
  tortoise: { name: 'Tortoise', image: tortoiseImg, isCarnivore: false },
  crocodile: { name: 'Crocodile', image: crocodileImg, isCarnivore: true },
  toucan: { name: 'Toucan', image: toucanImg, isCarnivore: false },
  snake: { name: 'Snake', image: snakeImg, isCarnivore: true },
  gorilla: { name: 'Gorilla', image: gorillaImg, isCarnivore: false },
};

// YES questions - animal shown matches the question
const yesQuestions: Question[] = Object.keys(animals).map((key) => ({
  askedAnimal: key,
  shownAnimal: key,
  correctAnswer: true,
}));

// NO questions - animal shown does NOT match the question
const noQuestions: Question[] = [
  { askedAnimal: 'lion', shownAnimal: 'elephant', correctAnswer: false },
  { askedAnimal: 'elephant', shownAnimal: 'giraffe', correctAnswer: false },
  { askedAnimal: 'giraffe', shownAnimal: 'zebra', correctAnswer: false },
  { askedAnimal: 'zebra', shownAnimal: 'hippo', correctAnswer: false },
  { askedAnimal: 'hippo', shownAnimal: 'rhino', correctAnswer: false },
  { askedAnimal: 'rhino', shownAnimal: 'lion', correctAnswer: false },
  { askedAnimal: 'cheetah', shownAnimal: 'tiger', correctAnswer: false },
  { askedAnimal: 'tiger', shownAnimal: 'cheetah', correctAnswer: false },
  { askedAnimal: 'monkey', shownAnimal: 'gorilla', correctAnswer: false },
  { askedAnimal: 'gorilla', shownAnimal: 'monkey', correctAnswer: false },
  { askedAnimal: 'ostrich', shownAnimal: 'toucan', correctAnswer: false },
  { askedAnimal: 'toucan', shownAnimal: 'ostrich', correctAnswer: false },
  { askedAnimal: 'tortoise', shownAnimal: 'crocodile', correctAnswer: false },
  { askedAnimal: 'crocodile', shownAnimal: 'hippo', correctAnswer: false },
  { askedAnimal: 'snake', shownAnimal: 'crocodile', correctAnswer: false },
];

const allQuestions = [...yesQuestions, ...noQuestions];

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function generateQuestions(count: number = 10): Question[] {
  const shuffled = shuffleArray(allQuestions);
  return shuffled.slice(0, count);
}

export function getAnimal(key: string): Animal {
  return animals[key] || animals.lion;
}

export function getArticle(name: string): string {
  const vowels = ['a', 'e', 'i', 'o', 'u'];
  return vowels.includes(name[0].toLowerCase()) ? 'an' : 'a';
}

export function getFoodEmoji(isCarnivore: boolean): string {
  return isCarnivore ? '🥩' : '🌿';
}
