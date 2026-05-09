import { LevelConfig } from './types';

export const LEVELS: LevelConfig[] = [
  // LEVEL 1: Sequential Intro
  {
    id: 1,
    grid: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 2, 1, 1, 3, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    startPos: { x: 2, y: 3 },
    startDir: 1,
    finishPos: { x: 5, y: 3 },
    availableBlocks: ['moveForward'],
    hint: 'Maju terus ke depan untuk mencapai tujuan!'
  },
  // LEVEL 2: Sequential with Turns
  {
    id: 2,
    grid: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 2, 1, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 3, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    startPos: { x: 2, y: 2 },
    startDir: 1,
    finishPos: { x: 4, y: 4 },
    availableBlocks: ['moveForward', 'turnLeft', 'turnRight'],
    hint: 'Gunakan belokan untuk mencapai titik akhir.'
  },
  // LEVEL 3: S-Curve
  {
    id: 3,
    grid: [
        [0,0,0,0,0,0,0,0,0,0],
        [0,2,1,0,0,0,0,0,0,0],
        [0,0,1,0,0,1,1,3,0,0],
        [0,0,1,1,1,1,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
    ],
    startPos: { x: 1, y: 1 },
    startDir: 1,
    finishPos: { x: 7, y: 2 },
    availableBlocks: ['moveForward', 'turnLeft', 'turnRight'],
    hint: 'Navigasikan berliku-liku!'
  },
  // LEVEL 4: S-Curve Long
  {
    id: 4,
    grid: [
        [0,0,0,0,0,0,0,0,0,0],
        [0,2,1,0,0,0,0,0,0,0],
        [0,0,1,1,1,1,1,1,0,0],
        [0,0,0,0,0,0,0,1,0,0],
        [0,0,3,1,1,1,1,1,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
    ],
    startPos: { x: 1, y: 1 },
    startDir: 1,
    finishPos: { x: 2, y: 4 },
    availableBlocks: ['moveForward', 'turnLeft', 'turnRight'],
    hint: 'Gunakan belokan yang tepat untuk mencapai finish.'
  },
  // LEVEL 5: Loops Intro
  {
    id: 5,
    grid: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 2, 1, 1, 1, 1, 1, 1, 3, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
    startPos: { x: 1, y: 2 },
    startDir: 1,
    finishPos: { x: 8, y: 2 },
    availableBlocks: ['moveForward', 'repeat_until'],
    hint: 'Gunakan blok perulangan agar lebih hemat blok!'
  },
  // LEVEL 6: Loop with Turn
  {
    id: 6,
    grid: [
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,2,1,0,0,0],
        [0,0,0,0,0,0,1,0,0,0],
        [0,0,0,0,0,0,1,0,0,0],
        [0,0,0,0,0,0,3,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
    ],
    startPos: { x: 5, y: 1 },
    startDir: 1,
    finishPos: { x: 6, y: 4 },
    availableBlocks: ['moveForward', 'turnRight', 'repeat_until'],
    hint: 'Kombinasikan belokan dan perulangan.'
  },
  // LEVEL 7: Loop Snake 
  {
    id: 7,
    grid: [
        [0,0,0,0,0,0,0,0,0,0],
        [0,2,1,1,1,1,1,0,0,0],
        [0,0,0,0,0,0,1,0,0,0],
        [0,0,3,1,1,1,1,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
    ],
    startPos: { x: 1, y: 1 },
    startDir: 1,
    finishPos: { x: 2, y: 3 },
    availableBlocks: ['moveForward', 'turnLeft', 'turnRight', 'repeat_until'],
    hint: 'Kadang kamu perlu memutar di akhir garis.'
  },
  // LEVEL 8: Stairs Loop
  {
    id: 8,
    grid: [
        [0,0,0,0,0,0,0,0,0,0],
        [0,2,1,0,0,0,0,0,0,0],
        [0,0,1,1,0,0,0,0,0,0],
        [0,0,0,1,1,0,0,0,0,0],
        [0,0,0,0,1,1,0,0,0,0],
        [0,0,0,0,0,1,3,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
    ],
    startPos: { x: 1, y: 1 },
    startDir: 1,
    finishPos: { x: 6, y: 5 },
    availableBlocks: ['moveForward', 'turnLeft', 'turnRight', 'repeat_until'],
    hint: 'Naik tangga menggunakan pola perulangan.'
  },
  // LEVEL 9: Spiral Loop
  {
    id: 9,
    grid: [
        [0,0,0,0,0,0,0,0,0,0],
        [0,2,1,1,1,1,1,1,0,0],
        [0,0,0,0,0,0,0,1,0,0],
        [0,0,3,1,1,0,0,1,0,0],
        [0,0,1,0,1,1,1,1,0,0],
        [0,0,1,1,1,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
    ],
    startPos: { x: 1, y: 1 },
    startDir: 1,
    finishPos: { x: 2, y: 3 },
    availableBlocks: ['moveForward', 'turnLeft', 'turnRight', 'repeat_until', 'repeat_times'],
    hint: 'Masuki spiral dengan perulangan sederhana.'
  },
  // LEVEL 10: Conditionals Intro
  {
    id: 10,
    grid: [
        [0,0,0,0,0,0,0,0,2,0],
        [0,0,0,0,0,0,0,0,1,0],
        [0,3,1,1,1,1,1,1,1,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
    ],
    startPos: { x: 8, y: 0 },
    startDir: 2,
    finishPos: { x: 1, y: 2 },
    availableBlocks: ['moveForward', 'turnLeft', 'turnRight', 'repeat_until', 'repeat_times', 'if_path'],
    hint: 'Gunakan blok "Kalau ada jalan" di dalam perulangan. Robot akan memeriksa jalan di setiap langkahnya!'
  },
  // LEVEL 11: Simple Junction
  {
    id: 11,
    grid: [
        [0,0,0,0,0,0,0,0,0,0],
        [0,2,1,1,1,1,1,0,0,0],
        [0,0,0,0,1,0,0,0,0,0],
        [0,0,0,0,1,1,3,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
    ],
    startPos: { x: 1, y: 1 },
    startDir: 1,
    finishPos: { x: 6, y: 3 },
    availableBlocks: ['moveForward', 'turnLeft', 'turnRight', 'repeat_until', 'repeat_times', 'if_path'],
    hint: 'Robot harus memilih belokan yang benar di persimpangan.'
  },
  // LEVEL 12: More Conditionals
  {
    id: 12,
    grid: [
        [0,0,0,0,0,0,1,1,1,0],
        [0,2,1,0,0,0,1,0,1,0],
        [0,0,1,1,1,1,1,0,3,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
    ],
    startPos: { x: 1, y: 1 },
    startDir: 1,
    finishPos: { x: 8, y: 2 },
    availableBlocks: ['moveForward', 'turnLeft', 'turnRight', 'repeat_until', 'repeat_times', 'if_path'],
    hint: 'Deteksi persimpangan.'
  },
  // LEVEL 13: Multiple Junctions
  {
    id: 13,
    grid: [
        [0,0,0,1,1,1,0,0,0,0],
        [0,2,1,1,0,1,0,1,3,0],
        [0,0,0,0,0,1,1,1,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
    ],
    startPos: { x: 1, y: 1 },
    startDir: 1,
    finishPos: { x: 8, y: 1 },
    availableBlocks: ['moveForward', 'turnLeft', 'turnRight', 'repeat_until', 'repeat_times', 'if_path'],
    hint: 'Banyak belokan! Pastikan robot selalu memeriksa jalan baru.'
  },
  // LEVEL 14: Left Turn Logic
  {
    id: 14,
    grid: [
        [3,1,1,0,0,0,0,0,0,0],
        [0,0,1,0,0,0,0,0,0,0],
        [1,1,1,0,0,0,0,0,0,0],
        [1,0,0,0,0,0,0,0,0,0],
        [2,1,1,1,1,1,1,1,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
    ],
    startPos: { x: 0, y: 4 },
    startDir: 1,
    finishPos: { x: 0, y: 0 },
    availableBlocks: ['moveForward', 'turnLeft', 'turnRight', 'repeat_until', 'repeat_times', 'if_path'],
    hint: 'Hanya perlu belok kiri setiap kali ada jalan ke kiri.'
  },
  // LEVEL 15: Complex If-Else
  {
    id: 15,
    grid: [
        [1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,0,0,0,0,0,1],
        [1,0,3,1,1,1,1,1,0,1],
        [1,0,1,0,0,0,0,1,0,1],
        [1,0,1,0,2,1,0,1,0,1],
        [1,0,1,0,0,1,0,1,0,1],
        [1,0,1,1,1,1,0,1,0,1],
        [1,0,0,0,0,0,0,1,0,1],
        [1,1,1,1,1,1,1,1,0,1],
        [0,0,0,0,0,0,0,0,0,1],
    ],
    startPos: { x: 4, y: 4 },
    startDir: 1,
    finishPos: { x: 2, y: 2 },
    availableBlocks: ['moveForward', 'turnLeft', 'turnRight', 'repeat_until', 'repeat_times', 'if_path', 'if_else'],
    hint: 'Gunakan logika If-Else di dalam loop.'
  },
  // LEVEL 16: Obstacle Avoidance
  {
    id: 16,
    grid: [
        [0,0,0,0,1,1,1,0,0,0],
        [0,2,1,1,1,0,1,0,3,0],
        [0,0,0,0,1,1,1,0,1,0],
        [0,0,0,0,0,0,1,1,1,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
    ],
    startPos: { x: 1, y: 1 },
    startDir: 1,
    finishPos: { x: 8, y: 1 },
    availableBlocks: ['moveForward', 'turnLeft', 'turnRight', 'repeat_until', 'repeat_times', 'if_path', 'if_else'],
    hint: 'Robot harus berputar arah jika mentok.'
  },
  // LEVEL 17: Zig-Zag Expert
  {
    id: 17,
    grid: [
        [0,2,1,1,0,0,0,0,0,0],
        [0,0,0,1,1,0,0,0,0,0],
        [0,0,0,0,1,1,0,0,0,0],
        [0,0,0,0,0,1,1,0,0,0],
        [0,0,0,0,0,0,1,1,3,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
    ],
    startPos: { x: 1, y: 0 },
    startDir: 1,
    finishPos: { x: 8, y: 4 },
    availableBlocks: ['moveForward', 'turnLeft', 'turnRight', 'repeat_until', 'repeat_times', 'if_path', 'if_else'],
    hint: 'Gunakan arah belokan yang tepat. Jalur ini didesain agar robot memiliki ruang cukup untuk bergerak maju di setiap segmen!'
  },
  // LEVEL 18: Snake Maze
  {
    id: 18,
    grid: [
        [2,1,0,1,1,1,0,1,1,3],
        [0,1,0,1,0,1,0,1,0,0],
        [0,1,1,1,0,1,1,1,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
    ],
    startPos: { x: 0, y: 0 },
    startDir: 1,
    finishPos: { x: 9, y: 0 },
    availableBlocks: ['moveForward', 'turnLeft', 'turnRight', 'repeat_until', 'repeat_times', 'if_path', 'if_else'],
    hint: 'Logika kompleks diperlukan untuk jalur berkelok.'
  },
  // LEVEL 19: Pre-Final Maze
  {
    id: 19,
    grid: [
        [1,1,1,0,0,0,0,0,0,0],
        [2,0,1,1,0,0,0,0,0,0],
        [0,0,0,1,1,0,0,0,0,0],
        [0,0,0,0,1,1,0,0,0,0],
        [0,0,0,0,0,1,1,0,0,0],
        [0,0,0,0,0,0,1,1,0,0],
        [0,0,0,0,0,0,0,1,1,0],
        [0,0,0,0,0,0,0,0,1,3],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
    ],
    startPos: { x: 0, y: 1 },
    startDir: 1,
    finishPos: { x: 9, y: 7 },
    availableBlocks: ['moveForward', 'turnLeft', 'turnRight', 'repeat_until', 'repeat_times', 'if_path', 'if_else'],
    hint: 'Hampir sampai! Perhatikan saat robot berbelok, ia membutuhkan setidaknya satu petak kosong di depannya.'
  },
  // LEVEL 20: The Ultimate Maze
  {
    id: 20,
    grid: [
        [0,2,1,1,0,0,0,0,0,0],
        [0,0,0,1,1,0,0,0,0,0],
        [0,0,0,0,1,1,0,0,0,0],
        [0,0,0,0,0,1,1,0,0,0],
        [0,0,0,0,0,0,1,1,0,0],
        [0,0,0,0,0,0,0,1,1,0],
        [0,0,0,0,0,0,0,0,1,0],
        [3,1,1,1,1,1,1,1,1,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
    ],
    startPos: { x: 1, y: 0 },
    startDir: 1,
    finishPos: { x: 0, y: 7 },
    availableBlocks: ['moveForward', 'turnLeft', 'turnRight', 'repeat_until', 'repeat_times', 'if_path', 'if_else'],
    hint: 'Tantangan terakhir! Labirin ini didesain untuk menguji pemahamanmu tentang perulangan dan navigasi presisi.'
  }
];


// Fill in more levels dynamically or with standard patterns to reach 20
// For brevity, I'll add a few more placeholders that look like real maze paths
// This is a simplified set for the demo, I will make sure all types are represented.
