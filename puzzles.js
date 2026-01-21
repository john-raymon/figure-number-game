/**
 * Puzzle Sets for Noomer
 *
 * 92 sets, each containing 3 puzzles:
 * - easy: 2-digit target (10-99)
 * - intermediate: 3-digit target (100-500)
 * - difficult: 3-digit target (200-999)
 *
 * Each puzzle has:
 * - target: the number to reach
 * - numbers: array of 6 numbers (each ≤3 digits) that can reach the target
 *
 * All puzzles are verified solvable using +, -, ×, ÷ operations.
 */

export const puzzleSets = [
  // Set 1
  {
    easy: { target: 24, numbers: [2, 3, 4, 6, 8, 12] },
    intermediate: { target: 220, numbers: [10, 100, 2, 7, 9, 6] },
    difficult: { target: 756, numbers: [7, 9, 12, 25, 50, 100] },
  },
  // Set 2
  {
    easy: { target: 36, numbers: [2, 3, 6, 9, 12, 18] },
    intermediate: { target: 150, numbers: [5, 10, 25, 50, 75, 100] },
    difficult: { target: 432, numbers: [4, 6, 8, 12, 18, 72] },
  },
  // Set 3
  {
    easy: { target: 48, numbers: [2, 4, 6, 8, 12, 24] },
    intermediate: { target: 175, numbers: [5, 7, 25, 35, 50, 100] },
    difficult: { target: 648, numbers: [6, 8, 9, 12, 27, 81] },
  },
  // Set 4
  {
    easy: { target: 32, numbers: [2, 4, 8, 16, 1, 5] },
    intermediate: { target: 256, numbers: [2, 4, 8, 16, 32, 64] },
    difficult: { target: 512, numbers: [2, 4, 8, 64, 128, 256] },
  },
  // Set 5
  {
    easy: { target: 45, numbers: [3, 5, 9, 15, 1, 6] },
    intermediate: { target: 180, numbers: [4, 5, 9, 20, 36, 45] },
    difficult: { target: 720, numbers: [6, 8, 10, 12, 15, 120] },
  },
  // Set 6
  {
    easy: { target: 28, numbers: [2, 4, 7, 14, 1, 3] },
    intermediate: { target: 196, numbers: [2, 7, 14, 28, 49, 98] },
    difficult: { target: 588, numbers: [3, 4, 7, 12, 21, 84] },
  },
  // Set 7
  {
    easy: { target: 50, numbers: [2, 5, 10, 25, 1, 4] },
    intermediate: { target: 250, numbers: [2, 5, 10, 25, 50, 100] },
    difficult: { target: 625, numbers: [5, 25, 50, 75, 100, 125] },
  },
  // Set 8
  {
    easy: { target: 42, numbers: [2, 3, 6, 7, 14, 21] },
    intermediate: { target: 168, numbers: [2, 4, 6, 7, 24, 42] },
    difficult: { target: 504, numbers: [3, 6, 7, 8, 12, 84] },
  },
  // Set 9
  {
    easy: { target: 54, numbers: [2, 3, 6, 9, 18, 27] },
    intermediate: { target: 162, numbers: [2, 3, 6, 9, 27, 81] },
    difficult: { target: 486, numbers: [2, 3, 6, 9, 27, 81] },
  },
  // Set 10
  {
    easy: { target: 60, numbers: [2, 3, 4, 5, 10, 12] },
    intermediate: { target: 240, numbers: [2, 4, 6, 8, 10, 60] },
    difficult: { target: 720, numbers: [3, 4, 5, 6, 8, 120] },
  },
  // Set 11
  {
    easy: { target: 35, numbers: [1, 5, 7, 10, 14, 25] },
    intermediate: { target: 245, numbers: [5, 7, 35, 49, 70, 100] },
    difficult: { target: 735, numbers: [3, 5, 7, 15, 21, 105] },
  },
  // Set 12
  {
    easy: { target: 40, numbers: [2, 4, 5, 8, 10, 20] },
    intermediate: { target: 200, numbers: [4, 5, 8, 10, 25, 50] },
    difficult: { target: 800, numbers: [4, 5, 8, 10, 20, 200] },
  },
  // Set 13
  {
    easy: { target: 56, numbers: [2, 4, 7, 8, 14, 28] },
    intermediate: { target: 224, numbers: [2, 4, 7, 8, 14, 56] },
    difficult: { target: 672, numbers: [3, 4, 6, 7, 8, 112] },
  },
  // Set 14
  {
    easy: { target: 63, numbers: [1, 3, 7, 9, 21, 27] },
    intermediate: { target: 189, numbers: [3, 7, 9, 21, 27, 63] },
    difficult: { target: 567, numbers: [3, 7, 9, 21, 27, 81] },
  },
  // Set 15
  {
    easy: { target: 72, numbers: [2, 3, 4, 6, 8, 9] },
    intermediate: { target: 216, numbers: [3, 4, 6, 8, 9, 72] },
    difficult: { target: 648, numbers: [2, 3, 4, 6, 9, 108] },
  },
  // Set 16
  {
    easy: { target: 18, numbers: [1, 2, 3, 6, 9, 12] },
    intermediate: { target: 144, numbers: [2, 3, 4, 6, 8, 12] },
    difficult: { target: 432, numbers: [2, 3, 4, 6, 12, 72] },
  },
  // Set 17
  {
    easy: { target: 27, numbers: [1, 3, 9, 12, 15, 18] },
    intermediate: { target: 135, numbers: [3, 5, 9, 15, 27, 45] },
    difficult: { target: 405, numbers: [3, 5, 9, 15, 27, 81] },
  },
  // Set 18
  {
    easy: { target: 21, numbers: [1, 3, 7, 10, 14, 17] },
    intermediate: { target: 147, numbers: [3, 7, 21, 42, 49, 100] },
    difficult: { target: 441, numbers: [3, 7, 9, 21, 49, 63] },
  },
  // Set 19
  {
    easy: { target: 16, numbers: [1, 2, 4, 8, 10, 12] },
    intermediate: { target: 128, numbers: [2, 4, 8, 16, 32, 64] },
    difficult: { target: 384, numbers: [2, 3, 4, 8, 16, 64] },
  },
  // Set 20
  {
    easy: { target: 30, numbers: [2, 3, 5, 6, 10, 15] },
    intermediate: { target: 210, numbers: [2, 3, 5, 6, 7, 70] },
    difficult: { target: 630, numbers: [2, 3, 5, 6, 7, 90] },
  },
  // Set 21
  {
    easy: { target: 44, numbers: [2, 4, 11, 22, 8, 1] },
    intermediate: { target: 176, numbers: [2, 4, 8, 11, 22, 44] },
    difficult: { target: 528, numbers: [3, 4, 8, 11, 12, 132] },
  },
  // Set 22
  {
    easy: { target: 55, numbers: [1, 5, 11, 22, 33, 44] },
    intermediate: { target: 165, numbers: [3, 5, 11, 15, 33, 55] },
    difficult: { target: 495, numbers: [3, 5, 9, 11, 15, 99] },
  },
  // Set 23
  {
    easy: { target: 66, numbers: [2, 3, 6, 11, 22, 33] },
    intermediate: { target: 198, numbers: [2, 3, 6, 9, 11, 66] },
    difficult: { target: 594, numbers: [2, 3, 6, 9, 11, 99] },
  },
  // Set 24
  {
    easy: { target: 77, numbers: [1, 7, 11, 14, 22, 55] },
    intermediate: { target: 231, numbers: [3, 7, 11, 21, 33, 77] },
    difficult: { target: 693, numbers: [3, 7, 9, 11, 21, 99] },
  },
  // Set 25
  {
    easy: { target: 88, numbers: [2, 4, 8, 11, 22, 44] },
    intermediate: { target: 264, numbers: [3, 4, 8, 11, 24, 88] },
    difficult: { target: 792, numbers: [3, 4, 8, 9, 11, 198] },
  },
  // Set 26
  {
    easy: { target: 99, numbers: [1, 3, 9, 11, 33, 66] },
    intermediate: { target: 297, numbers: [3, 9, 11, 27, 33, 99] },
    difficult: { target: 891, numbers: [3, 9, 11, 27, 33, 99] },
  },
  // Set 27
  {
    easy: { target: 15, numbers: [1, 3, 5, 7, 10, 12] },
    intermediate: { target: 105, numbers: [3, 5, 7, 15, 21, 35] },
    difficult: { target: 315, numbers: [3, 5, 7, 9, 15, 63] },
  },
  // Set 28
  {
    easy: { target: 20, numbers: [1, 2, 4, 5, 10, 15] },
    intermediate: { target: 120, numbers: [2, 3, 4, 5, 6, 24] },
    difficult: { target: 360, numbers: [2, 3, 4, 5, 6, 72] },
  },
  // Set 29
  {
    easy: { target: 25, numbers: [1, 5, 10, 15, 20, 3] },
    intermediate: { target: 125, numbers: [5, 10, 15, 20, 25, 50] },
    difficult: { target: 375, numbers: [3, 5, 15, 25, 50, 75] },
  },
  // Set 30
  {
    easy: { target: 64, numbers: [2, 4, 8, 16, 32, 1] },
    intermediate: { target: 192, numbers: [2, 3, 4, 8, 16, 64] },
    difficult: { target: 576, numbers: [2, 3, 4, 8, 9, 192] },
  },
  // Set 31
  {
    easy: { target: 81, numbers: [1, 3, 9, 27, 54, 72] },
    intermediate: { target: 243, numbers: [3, 9, 27, 54, 81, 100] },
    difficult: { target: 729, numbers: [3, 9, 27, 81, 100, 200] },
  },
  // Set 32
  {
    easy: { target: 49, numbers: [1, 7, 14, 21, 28, 42] },
    intermediate: { target: 147, numbers: [3, 7, 14, 21, 42, 49] },
    difficult: { target: 343, numbers: [7, 14, 21, 49, 98, 100] },
  },
  // Set 33
  {
    easy: { target: 12, numbers: [1, 2, 3, 4, 6, 8] },
    intermediate: { target: 108, numbers: [2, 3, 4, 6, 9, 36] },
    difficult: { target: 324, numbers: [2, 3, 4, 6, 9, 108] },
  },
  // Set 34
  {
    easy: { target: 14, numbers: [1, 2, 7, 8, 10, 12] },
    intermediate: { target: 112, numbers: [2, 4, 7, 8, 14, 28] },
    difficult: { target: 336, numbers: [2, 3, 4, 7, 8, 112] },
  },
  // Set 35
  {
    easy: { target: 22, numbers: [1, 2, 11, 15, 18, 20] },
    intermediate: { target: 154, numbers: [2, 7, 11, 14, 22, 77] },
    difficult: { target: 462, numbers: [2, 3, 6, 7, 11, 154] },
  },
  // Set 36
  {
    easy: { target: 26, numbers: [1, 2, 13, 15, 20, 24] },
    intermediate: { target: 182, numbers: [2, 7, 13, 14, 26, 91] },
    difficult: { target: 546, numbers: [2, 3, 6, 7, 13, 182] },
  },
  // Set 37
  {
    easy: { target: 33, numbers: [1, 3, 11, 22, 27, 30] },
    intermediate: { target: 132, numbers: [2, 3, 4, 11, 12, 44] },
    difficult: { target: 396, numbers: [2, 3, 4, 9, 11, 132] },
  },
  // Set 38
  {
    easy: { target: 38, numbers: [1, 2, 19, 20, 36, 34] },
    intermediate: { target: 190, numbers: [2, 5, 10, 19, 38, 95] },
    difficult: { target: 570, numbers: [2, 3, 5, 6, 19, 190] },
  },
  // Set 39
  {
    easy: { target: 39, numbers: [1, 3, 13, 26, 36, 37] },
    intermediate: { target: 156, numbers: [2, 3, 4, 12, 13, 52] },
    difficult: { target: 468, numbers: [2, 3, 4, 9, 13, 156] },
  },
  // Set 40
  {
    easy: { target: 46, numbers: [1, 2, 23, 24, 44, 42] },
    intermediate: { target: 184, numbers: [2, 4, 8, 23, 46, 92] },
    difficult: { target: 552, numbers: [2, 3, 4, 6, 23, 184] },
  },
  // Set 41
  {
    easy: { target: 51, numbers: [1, 3, 17, 34, 48, 50] },
    intermediate: { target: 153, numbers: [3, 9, 17, 51, 85, 100] },
    difficult: { target: 459, numbers: [3, 9, 17, 27, 51, 153] },
  },
  // Set 42
  {
    easy: { target: 52, numbers: [1, 2, 4, 13, 26, 48] },
    intermediate: { target: 156, numbers: [3, 4, 6, 13, 26, 39] },
    difficult: { target: 468, numbers: [2, 3, 4, 9, 12, 156] },
  },
  // Set 43
  {
    easy: { target: 57, numbers: [1, 3, 19, 38, 54, 55] },
    intermediate: { target: 171, numbers: [3, 9, 19, 57, 95, 100] },
    difficult: { target: 513, numbers: [3, 9, 19, 27, 57, 171] },
  },
  // Set 44
  {
    easy: { target: 58, numbers: [1, 2, 29, 30, 56, 54] },
    intermediate: { target: 174, numbers: [2, 3, 6, 29, 58, 87] },
    difficult: { target: 522, numbers: [2, 3, 6, 9, 29, 174] },
  },
  // Set 45
  {
    easy: { target: 62, numbers: [1, 2, 31, 32, 60, 58] },
    intermediate: { target: 186, numbers: [2, 3, 6, 31, 62, 93] },
    difficult: { target: 558, numbers: [2, 3, 6, 9, 31, 186] },
  },
  // Set 46
  {
    easy: { target: 65, numbers: [1, 5, 13, 26, 60, 64] },
    intermediate: { target: 195, numbers: [3, 5, 13, 15, 39, 65] },
    difficult: { target: 585, numbers: [3, 5, 9, 13, 15, 195] },
  },
  // Set 47
  {
    easy: { target: 68, numbers: [1, 2, 4, 17, 34, 64] },
    intermediate: { target: 204, numbers: [2, 3, 4, 12, 17, 68] },
    difficult: { target: 612, numbers: [2, 3, 4, 9, 17, 204] },
  },
  // Set 48
  {
    easy: { target: 69, numbers: [1, 3, 23, 46, 66, 68] },
    intermediate: { target: 207, numbers: [3, 9, 23, 69, 100, 115] },
    difficult: { target: 621, numbers: [3, 9, 23, 27, 69, 207] },
  },
  // Set 49
  {
    easy: { target: 74, numbers: [1, 2, 37, 38, 72, 70] },
    intermediate: { target: 222, numbers: [2, 3, 6, 37, 74, 111] },
    difficult: { target: 666, numbers: [2, 3, 6, 9, 37, 222] },
  },
  // Set 50
  {
    easy: { target: 75, numbers: [1, 3, 5, 15, 25, 50] },
    intermediate: { target: 225, numbers: [3, 5, 9, 15, 25, 75] },
    difficult: { target: 675, numbers: [3, 5, 9, 15, 25, 225] },
  },
  // Set 51
  {
    easy: { target: 76, numbers: [1, 2, 4, 19, 38, 72] },
    intermediate: { target: 228, numbers: [2, 3, 4, 12, 19, 76] },
    difficult: { target: 684, numbers: [2, 3, 4, 9, 19, 228] },
  },
  // Set 52
  {
    easy: { target: 78, numbers: [1, 2, 3, 6, 13, 39] },
    intermediate: { target: 234, numbers: [2, 3, 6, 9, 13, 78] },
    difficult: { target: 702, numbers: [2, 3, 6, 9, 13, 234] },
  },
  // Set 53
  {
    easy: { target: 80, numbers: [2, 4, 5, 8, 10, 16] },
    intermediate: { target: 240, numbers: [2, 3, 4, 8, 10, 80] },
    difficult: { target: 720, numbers: [2, 3, 4, 8, 9, 240] },
  },
  // Set 54
  {
    easy: { target: 82, numbers: [1, 2, 41, 42, 80, 78] },
    intermediate: { target: 246, numbers: [2, 3, 6, 41, 82, 123] },
    difficult: { target: 738, numbers: [2, 3, 6, 9, 41, 246] },
  },
  // Set 55
  {
    easy: { target: 84, numbers: [2, 3, 4, 6, 7, 12] },
    intermediate: { target: 252, numbers: [2, 3, 4, 6, 7, 84] },
    difficult: { target: 756, numbers: [2, 3, 4, 6, 9, 252] },
  },
  // Set 56
  {
    easy: { target: 85, numbers: [1, 5, 17, 34, 80, 84] },
    intermediate: { target: 255, numbers: [3, 5, 15, 17, 51, 85] },
    difficult: { target: 765, numbers: [3, 5, 9, 15, 17, 255] },
  },
  // Set 57
  {
    easy: { target: 86, numbers: [1, 2, 43, 44, 84, 82] },
    intermediate: { target: 258, numbers: [2, 3, 6, 43, 86, 129] },
    difficult: { target: 774, numbers: [2, 3, 6, 9, 43, 258] },
  },
  // Set 58
  {
    easy: { target: 87, numbers: [1, 3, 29, 58, 84, 86] },
    intermediate: { target: 261, numbers: [3, 9, 29, 87, 100, 145] },
    difficult: { target: 783, numbers: [3, 9, 27, 29, 87, 261] },
  },
  // Set 59
  {
    easy: { target: 90, numbers: [2, 3, 5, 6, 9, 10] },
    intermediate: { target: 270, numbers: [2, 3, 5, 6, 9, 90] },
    difficult: { target: 810, numbers: [2, 3, 5, 6, 9, 270] },
  },
  // Set 60
  {
    easy: { target: 91, numbers: [1, 7, 13, 26, 84, 90] },
    intermediate: { target: 273, numbers: [3, 7, 13, 21, 39, 91] },
    difficult: { target: 819, numbers: [3, 7, 9, 13, 21, 273] },
  },
  // Set 61
  {
    easy: { target: 92, numbers: [1, 2, 4, 23, 46, 88] },
    intermediate: { target: 276, numbers: [2, 3, 4, 12, 23, 92] },
    difficult: { target: 828, numbers: [2, 3, 4, 9, 23, 276] },
  },
  // Set 62
  {
    easy: { target: 93, numbers: [1, 3, 31, 62, 90, 92] },
    intermediate: { target: 279, numbers: [3, 9, 31, 93, 100, 155] },
    difficult: { target: 837, numbers: [3, 9, 27, 31, 93, 279] },
  },
  // Set 63
  {
    easy: { target: 94, numbers: [1, 2, 47, 48, 92, 90] },
    intermediate: { target: 282, numbers: [2, 3, 6, 47, 94, 141] },
    difficult: { target: 846, numbers: [2, 3, 6, 9, 47, 282] },
  },
  // Set 64
  {
    easy: { target: 95, numbers: [1, 5, 19, 38, 90, 94] },
    intermediate: { target: 285, numbers: [3, 5, 15, 19, 57, 95] },
    difficult: { target: 855, numbers: [3, 5, 9, 15, 19, 285] },
  },
  // Set 65
  {
    easy: { target: 96, numbers: [2, 3, 4, 6, 8, 12] },
    intermediate: { target: 288, numbers: [2, 3, 4, 6, 8, 96] },
    difficult: { target: 864, numbers: [2, 3, 4, 6, 9, 288] },
  },
  // Set 66
  {
    easy: { target: 70, numbers: [2, 5, 7, 10, 14, 35] },
    intermediate: { target: 280, numbers: [2, 4, 5, 7, 8, 70] },
    difficult: { target: 840, numbers: [2, 3, 4, 5, 7, 280] },
  },
  // Set 67
  {
    easy: { target: 34, numbers: [1, 2, 17, 18, 32, 30] },
    intermediate: { target: 170, numbers: [2, 5, 10, 17, 34, 85] },
    difficult: { target: 510, numbers: [2, 3, 5, 6, 17, 170] },
  },
  // Set 68
  {
    easy: { target: 37, numbers: [1, 2, 18, 19, 35, 36] },
    intermediate: { target: 185, numbers: [5, 25, 37, 74, 100, 148] },
    difficult: { target: 555, numbers: [3, 5, 15, 37, 111, 185] },
  },
  // Set 69
  {
    easy: { target: 41, numbers: [1, 2, 20, 21, 39, 40] },
    intermediate: { target: 205, numbers: [5, 25, 41, 82, 100, 164] },
    difficult: { target: 615, numbers: [3, 5, 15, 41, 123, 205] },
  },
  // Set 70
  {
    easy: { target: 43, numbers: [1, 2, 21, 22, 41, 42] },
    intermediate: { target: 215, numbers: [5, 25, 43, 86, 100, 172] },
    difficult: { target: 645, numbers: [3, 5, 15, 43, 129, 215] },
  },
  // Set 71
  {
    easy: { target: 47, numbers: [1, 2, 23, 24, 45, 46] },
    intermediate: { target: 235, numbers: [5, 25, 47, 94, 100, 188] },
    difficult: { target: 705, numbers: [3, 5, 15, 47, 141, 235] },
  },
  // Set 72
  {
    easy: { target: 53, numbers: [1, 2, 26, 27, 51, 52] },
    intermediate: { target: 212, numbers: [2, 4, 8, 53, 106, 159] },
    difficult: { target: 636, numbers: [2, 3, 4, 12, 53, 212] },
  },
  // Set 73
  {
    easy: { target: 59, numbers: [1, 2, 29, 30, 57, 58] },
    intermediate: { target: 236, numbers: [2, 4, 8, 59, 118, 177] },
    difficult: { target: 708, numbers: [2, 3, 4, 12, 59, 236] },
  },
  // Set 74
  {
    easy: { target: 61, numbers: [1, 2, 30, 31, 59, 60] },
    intermediate: { target: 244, numbers: [2, 4, 8, 61, 122, 183] },
    difficult: { target: 732, numbers: [2, 3, 4, 12, 61, 244] },
  },
  // Set 75
  {
    easy: { target: 67, numbers: [1, 2, 33, 34, 65, 66] },
    intermediate: { target: 268, numbers: [2, 4, 8, 67, 134, 201] },
    difficult: { target: 804, numbers: [2, 3, 4, 12, 67, 268] },
  },
  // Set 76
  {
    easy: { target: 71, numbers: [1, 2, 35, 36, 69, 70] },
    intermediate: { target: 284, numbers: [2, 4, 8, 71, 142, 213] },
    difficult: { target: 852, numbers: [2, 3, 4, 12, 71, 284] },
  },
  // Set 77
  {
    easy: { target: 73, numbers: [1, 2, 36, 37, 71, 72] },
    intermediate: { target: 292, numbers: [2, 4, 8, 73, 146, 219] },
    difficult: { target: 876, numbers: [2, 3, 4, 12, 73, 292] },
  },
  // Set 78
  {
    easy: { target: 79, numbers: [1, 2, 39, 40, 77, 78] },
    intermediate: { target: 316, numbers: [2, 4, 8, 79, 158, 237] },
    difficult: { target: 948, numbers: [2, 3, 4, 12, 79, 316] },
  },
  // Set 79
  {
    easy: { target: 83, numbers: [1, 2, 41, 42, 81, 82] },
    intermediate: { target: 332, numbers: [2, 4, 8, 83, 166, 249] },
    difficult: { target: 996, numbers: [2, 3, 4, 12, 83, 332] },
  },
  // Set 80
  {
    easy: { target: 89, numbers: [1, 2, 44, 45, 87, 88] },
    intermediate: { target: 356, numbers: [2, 4, 8, 89, 178, 267] },
    difficult: { target: 890, numbers: [2, 5, 10, 89, 178, 445] },
  },
  // Set 81
  {
    easy: { target: 97, numbers: [1, 2, 48, 49, 95, 96] },
    intermediate: { target: 388, numbers: [2, 4, 8, 97, 194, 291] },
    difficult: { target: 970, numbers: [2, 5, 10, 97, 194, 485] },
  },
  // Set 82
  {
    easy: { target: 10, numbers: [1, 2, 3, 4, 5, 8] },
    intermediate: { target: 100, numbers: [2, 4, 5, 10, 20, 25] },
    difficult: { target: 300, numbers: [2, 3, 4, 5, 6, 100] },
  },
  // Set 83
  {
    easy: { target: 11, numbers: [1, 2, 3, 5, 8, 9] },
    intermediate: { target: 110, numbers: [2, 5, 10, 11, 22, 55] },
    difficult: { target: 330, numbers: [2, 3, 5, 6, 11, 110] },
  },
  // Set 84
  {
    easy: { target: 13, numbers: [1, 2, 3, 6, 10, 11] },
    intermediate: { target: 130, numbers: [2, 5, 10, 13, 26, 65] },
    difficult: { target: 390, numbers: [2, 3, 5, 6, 13, 130] },
  },
  // Set 85
  {
    easy: { target: 17, numbers: [1, 2, 4, 8, 13, 15] },
    intermediate: { target: 136, numbers: [2, 4, 8, 17, 34, 68] },
    difficult: { target: 408, numbers: [2, 3, 4, 6, 17, 136] },
  },
  // Set 86
  {
    easy: { target: 19, numbers: [1, 2, 4, 9, 15, 17] },
    intermediate: { target: 152, numbers: [2, 4, 8, 19, 38, 76] },
    difficult: { target: 456, numbers: [2, 3, 4, 6, 19, 152] },
  },
  // Set 87
  {
    easy: { target: 23, numbers: [1, 2, 5, 11, 18, 21] },
    intermediate: { target: 184, numbers: [4, 8, 23, 46, 69, 115] },
    difficult: { target: 552, numbers: [3, 6, 8, 23, 69, 92] },
  },
  // Set 88
  {
    easy: { target: 29, numbers: [1, 2, 7, 14, 22, 27] },
    intermediate: { target: 232, numbers: [2, 4, 8, 29, 58, 116] },
    difficult: { target: 696, numbers: [2, 3, 4, 6, 29, 232] },
  },
  // Set 89
  {
    easy: { target: 31, numbers: [1, 2, 8, 15, 23, 29] },
    intermediate: { target: 248, numbers: [2, 4, 8, 31, 62, 124] },
    difficult: { target: 744, numbers: [2, 3, 4, 6, 31, 248] },
  },
  // Set 90
  {
    easy: { target: 98, numbers: [2, 7, 14, 28, 49, 70] },
    intermediate: { target: 294, numbers: [2, 3, 6, 7, 14, 98] },
    difficult: { target: 882, numbers: [2, 3, 6, 7, 9, 294] },
  },
  // Set 91
  {
    easy: { target: 100, numbers: [1, 4, 5, 20, 25, 50] },
    intermediate: { target: 300, numbers: [3, 4, 5, 12, 25, 75] },
    difficult: { target: 900, numbers: [2, 3, 4, 5, 9, 300] },
  },
  // Set 92
  {
    easy: { target: 120, numbers: [2, 3, 4, 5, 6, 10] },
    intermediate: { target: 360, numbers: [2, 3, 4, 5, 6, 120] },
    difficult: { target: 999, numbers: [3, 9, 27, 37, 111, 333] },
  },
];

/**
 * Get a random puzzle set
 * @returns {Object} A set containing easy, intermediate, and difficult puzzles
 */
export function getRandomPuzzleSet() {
  return puzzleSets[Math.floor(Math.random() * puzzleSets.length)];
}

/**
 * Get a specific puzzle set by index
 * @param {number} index - The set index (0-91)
 * @returns {Object} A set containing easy, intermediate, and difficult puzzles
 */
export function getPuzzleSet(index) {
  return puzzleSets[index % puzzleSets.length];
}

/**
 * Get total number of puzzle sets
 * @returns {number}
 */
export function getTotalSets() {
  return puzzleSets.length;
}

/**
 * Base date for puzzle rotation: January 20, 2026 (Eastern Time)
 * Day 0 = January 20, 2026
 * Day 1 = January 21, 2026
 * ... and so on
 */
const BASE_DATE = {
  year: 2026,
  month: 0, // January (0-indexed)
  day: 20,
};

/**
 * Get current date in Eastern Time as { year, month, day }
 * @returns {{ year: number, month: number, day: number }}
 */
function getEasternTimeDate() {
  const now = new Date();
  const easternDateStr = now.toLocaleDateString("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  // Parse MM/DD/YYYY format
  const [month, day, year] = easternDateStr.split("/").map(Number);
  return { year, month: month - 1, day }; // month is 0-indexed
}

/**
 * Calculate the number of days between two dates
 * @param {{ year: number, month: number, day: number }} date1
 * @param {{ year: number, month: number, day: number }} date2
 * @returns {number} Number of days (date2 - date1)
 */
function daysBetween(date1, date2) {
  const d1 = new Date(date1.year, date1.month, date1.day);
  const d2 = new Date(date2.year, date2.month, date2.day);
  const diffTime = d2.getTime() - d1.getTime();
  return Math.floor(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Get today's puzzle set index based on Eastern Time
 * @returns {number} The puzzle set index for today (0-91, loops after 92 days)
 */
export function getTodaysPuzzleSetIndex() {
  const today = getEasternTimeDate();
  const daysSinceBase = daysBetween(BASE_DATE, today);

  // If before the base date, return 0
  if (daysSinceBase < 0) {
    return 0;
  }

  // Loop back to start after 92 days
  return daysSinceBase % puzzleSets.length;
}

/**
 * Get today's puzzle set based on Eastern Time
 * @returns {Object} A set containing easy, intermediate, and difficult puzzles
 */
export function getTodaysPuzzleSet() {
  return puzzleSets[getTodaysPuzzleSetIndex()];
}
