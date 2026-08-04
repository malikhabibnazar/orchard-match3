import Tile from './Tile.js';
import { TILE_TYPES } from './assets.js';

/**
 * Grid Manager Class
 * Handles 6x6 fruit board state, match detection (horizontal & vertical lines of 3+),
 * swap validation, gravity falling, refill, and combo scoring cascades.
 */
export default class Grid {
    constructor(scene, rows = 6, cols = 6, startX = 175, startY = 320, tileSize = 90) {
        this.scene = scene;
        this.rows = rows;
        this.cols = cols;
        this.startX = startX;
        this.startY = startY;
        this.tileSize = tileSize;
        
        this.matrix = [];
        this.bgSlots = [];
        this.isProcessing = false;
    }

    getPixelPos(row, col) {
        return {
            x: this.startX + col * this.tileSize,
            y: this.startY + row * this.tileSize
        };
    }

    /**
     * Build initial board state ensuring zero initial 3-in-a-row matches
     */
    createBoard() {
        // Draw dark translucent rounded board container background
        const containerWidth = this.cols * this.tileSize + 20;
        const containerHeight = this.rows * this.tileSize + 20;
        const boardBg = this.scene.add.graphics();
        boardBg.fillStyle(0x000000, 0.18);
        boardBg.fillRoundedRect(this.startX - 45 - 10, this.startY - 45 - 10, containerWidth, containerHeight, 24);
        boardBg.lineStyle(1.5, 0xFFFFFF, 0.12);
        boardBg.strokeRoundedRect(this.startX - 45 - 10, this.startY - 45 - 10, containerWidth, containerHeight, 24);

        for (let r = 0; r < this.rows; r++) {
            this.matrix[r] = [];
            for (let c = 0; c < this.cols; c++) {
                const pos = this.getPixelPos(r, c);
                
                const bgSlot = this.scene.add.image(pos.x, pos.y, 'tile_bg').setDisplaySize(84, 84);
                this.bgSlots.push(bgSlot);

                let typeIndex;
                do {
                    typeIndex = Phaser.Math.Between(0, TILE_TYPES.length - 1);
                } while (this.createsInitialMatch(r, c, typeIndex));

                const textureKey = TILE_TYPES[typeIndex];
                const tile = new Tile(this.scene, pos.x, pos.y, r, c, typeIndex, textureKey);
                this.matrix[r][c] = tile;
            }
        }
    }

    createsInitialMatch(row, col, typeIndex) {
        if (col >= 2) {
            if (this.matrix[row][col - 1]?.typeIndex === typeIndex &&
                this.matrix[row][col - 2]?.typeIndex === typeIndex) {
                return true;
            }
        }
        if (row >= 2) {
            if (this.matrix[row - 1]?.[col]?.typeIndex === typeIndex &&
                this.matrix[row - 2]?.[col]?.typeIndex === typeIndex) {
                return true;
            }
        }
        return false;
    }

    areAdjacent(tileA, tileB) {
        const rowDiff = Math.abs(tileA.row - tileB.row);
        const colDiff = Math.abs(tileA.col - tileB.col);
        return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
    }

    swapTiles(tileA, tileB, onComplete) {
        this.isProcessing = true;

        const posA = this.getPixelPos(tileA.row, tileA.col);
        const posB = this.getPixelPos(tileB.row, tileB.col);

        const rowA = tileA.row, colA = tileA.col;
        const rowB = tileB.row, colB = tileB.col;

        this.matrix[rowA][colA] = tileB;
        this.matrix[rowB][colB] = tileA;

        tileA.setGridPosition(rowB, colB);
        tileB.setGridPosition(rowA, colA);

        let completedTweens = 0;
        const checkTweenDone = () => {
            completedTweens++;
            if (completedTweens === 2) {
                const matches = this.findMatches();
                if (matches.length > 0) {
                    this.processCascade(1, 0, (totalScore) => {
                        this.isProcessing = false;
                        if (onComplete) onComplete(true, totalScore);
                    });
                } else {
                    // Revert invalid swap
                    this.matrix[rowA][colA] = tileA;
                    this.matrix[rowB][colB] = tileB;

                    tileA.setGridPosition(rowA, colA);
                    tileB.setGridPosition(rowB, colB);

                    let revertDone = 0;
                    tileA.moveTo(posA.x, posA.y, 180, () => {
                        if (++revertDone === 2) {
                            this.isProcessing = false;
                            if (onComplete) onComplete(false, 0);
                        }
                    });
                    tileB.moveTo(posB.x, posB.y, 180, () => {
                        if (++revertDone === 2) {
                            this.isProcessing = false;
                            if (onComplete) onComplete(false, 0);
                        }
                    });
                }
            }
        };

        tileA.moveTo(posB.x, posB.y, 180, checkTweenDone);
        tileB.moveTo(posA.x, posA.y, 180, checkTweenDone);
    }

    findMatches() {
        const matchedSet = new Set();

        // 1. Horizontal Scan
        for (let r = 0; r < this.rows; r++) {
            let matchLength = 1;
            for (let c = 0; c < this.cols; c++) {
                const current = this.matrix[r][c];
                const next = c < this.cols - 1 ? this.matrix[r][c + 1] : null;

                if (current && next && current.typeIndex === next.typeIndex) {
                    matchLength++;
                } else {
                    if (matchLength >= 3) {
                        for (let i = 0; i < matchLength; i++) {
                            matchedSet.add(this.matrix[r][c - i]);
                        }
                    }
                    matchLength = 1;
                }
            }
        }

        // 2. Vertical Scan
        for (let c = 0; c < this.cols; c++) {
            let matchLength = 1;
            for (let r = 0; r < this.rows; r++) {
                const current = this.matrix[r][c];
                const next = r < this.rows - 1 ? this.matrix[r + 1][c] : null;

                if (current && next && current.typeIndex === next.typeIndex) {
                    matchLength++;
                } else {
                    if (matchLength >= 3) {
                        for (let i = 0; i < matchLength; i++) {
                            matchedSet.add(this.matrix[r - i][c]);
                        }
                    }
                    matchLength = 1;
                }
            }
        }

        return Array.from(matchedSet);
    }

    processCascade(comboMultiplier = 1, accumulatedScore = 0, onComplete = null) {
        const matches = this.findMatches();
        if (matches.length === 0) {
            if (onComplete) onComplete(accumulatedScore);
            return;
        }

        const pointsGained = matches.length * 50 * comboMultiplier;
        const currentScoreTurn = accumulatedScore + pointsGained;

        let destroyedCount = 0;
        matches.forEach(tile => {
            this.matrix[tile.row][tile.col] = null;
            tile.destroyWithAnim(() => {
                destroyedCount++;
                if (destroyedCount === matches.length) {
                    this.applyGravityAndRefill(() => {
                        this.processCascade(comboMultiplier + 1, currentScoreTurn, onComplete);
                    });
                }
            });
        });
    }

    applyGravityAndRefill(onComplete) {
        let maxFallingTweens = 0;
        let completedFallingTweens = 0;

        const checkGravityDone = () => {
            completedFallingTweens++;
            if (completedFallingTweens >= maxFallingTweens) {
                if (onComplete) onComplete();
            }
        };

        for (let c = 0; c < this.cols; c++) {
            let emptySlots = 0;
            for (let r = this.rows - 1; r >= 0; r--) {
                if (this.matrix[r][c] === null) {
                    emptySlots++;
                } else if (emptySlots > 0) {
                    const tile = this.matrix[r][c];
                    const targetRow = r + emptySlots;

                    this.matrix[targetRow][c] = tile;
                    this.matrix[r][c] = null;
                    tile.setGridPosition(targetRow, c);

                    const targetPos = this.getPixelPos(targetRow, c);
                    maxFallingTweens++;
                    tile.moveTo(targetPos.x, targetPos.y, 220 + emptySlots * 25, checkGravityDone);
                }
            }

            for (let r = 0; r < emptySlots; r++) {
                const targetRow = r;
                const spawnY = this.startY - (emptySlots - r) * this.tileSize;
                const targetPos = this.getPixelPos(targetRow, c);

                const typeIndex = Phaser.Math.Between(0, TILE_TYPES.length - 1);
                const textureKey = TILE_TYPES[typeIndex];

                const newTile = new Tile(this.scene, targetPos.x, spawnY, targetRow, c, typeIndex, textureKey);
                this.matrix[targetRow][c] = newTile;

                maxFallingTweens++;
                newTile.moveTo(targetPos.x, targetPos.y, 260 + emptySlots * 30, checkGravityDone);
            }
        }

        if (maxFallingTweens === 0) {
            if (onComplete) onComplete();
        }
    }
}
