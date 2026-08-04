import Grid from '../Grid.js';

/**
 * GameScene - Orchard Match-3 Gameplay Screen
 * Features expanded 3-column HUD (Score, Moves Left, Goal) with extra-large digits (64px/66px),
 * score progress bar, Home button, 6x6 fruit grid, and win/lose evaluation.
 */
export default class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    init() {
        this.score = 0;
        this.displayedScore = 0;
        this.movesLeft = 15;
        this.targetScore = 1000;
        this.selectedTile = null;
        this.isGameOver = false;
    }

    create() {
        const { width, height } = this.scale;

        // Background
        this.add.image(width / 2, height / 2, 'orchard_bg').setDisplaySize(width, height);

        // Selection Highlight overlay frame (3px solid cream outline)
        this.selectionFrame = this.add.image(-100, -100, 'tile_select')
            .setDisplaySize(88, 88)
            .setVisible(false)
            .setDepth(10);

        // Build UI Header & Progress Bar
        this.createHUD(width);

        // Initialize Grid Manager (6x6 centered grid)
        this.grid = new Grid(this, 6, 6, 175, 320, 90);
        this.grid.createBoard();

        // Register Input Listener
        this.input.on('gameobjectdown', this.onTileClicked, this);
    }

    /**
     * Build HUD Header with 3 Columns & Progress Bar (Extra-large scorecard digits: 64px / 66px)
     */
    createHUD(width) {
        // 1. Home Button (Top Left)
        const homeBtnContainer = this.add.container(65, 80).setDepth(20);

        const homeBg = this.add.graphics();
        homeBg.fillStyle(0xFFFFFF, 0.14);
        homeBg.fillRoundedRect(-30, -30, 60, 60, 18);
        homeBg.lineStyle(1.5, 0xFFFFFF, 0.3);
        homeBg.strokeRoundedRect(-30, -30, 60, 60, 18);
        homeBtnContainer.add(homeBg);

        const homeIcon = this.add.image(0, 0, 'home_icon').setDisplaySize(30, 30);
        homeBtnContainer.add(homeIcon);

        const homeHitArea = new Phaser.Geom.Rectangle(-30, -30, 60, 60);
        homeBtnContainer.setInteractive(homeHitArea, Phaser.Geom.Rectangle.Contains);
        homeBtnContainer.cursor = 'pointer';

        homeBtnContainer.on('pointerover', () => {
            this.tweens.add({ targets: homeBtnContainer, scaleX: 1.1, scaleY: 1.1, duration: 150 });
        });

        homeBtnContainer.on('pointerout', () => {
            this.tweens.add({ targets: homeBtnContainer, scaleX: 1.0, scaleY: 1.0, duration: 150 });
        });

        homeBtnContainer.on('pointerdown', () => {
            this.tweens.add({
                targets: homeBtnContainer,
                scaleX: 0.9,
                scaleY: 0.9,
                duration: 100,
                yoyo: true,
                onComplete: () => {
                    this.scene.start('MenuScene');
                }
            });
        });

        // 2. HUD Container (Expanded height: 120px for extra-large digits)
        const hudContainer = this.add.container(width / 2 + 30, 80);

        const bgGraphics = this.add.graphics();
        bgGraphics.fillStyle(0x000000, 0.4);
        bgGraphics.fillRoundedRect(-300, -60, 600, 120, 24);
        bgGraphics.lineStyle(2, 0xFFFFFF, 0.2);
        bgGraphics.strokeRoundedRect(-300, -60, 600, 120, 24);
        hudContainer.add(bgGraphics);

        // Column 1: SCORE (Label: 20px, Digits: 64px)
        const scoreLabel = this.add.text(-200, -32, 'SCORE', {
            fontFamily: 'Poppins, sans-serif',
            fontSize: '20px',
            fontStyle: '700',
            color: '#FFF8ED'
        }).setOrigin(0.5);
        scoreLabel.setLetterSpacing(2);
        hudContainer.add(scoreLabel);

        this.scoreText = this.add.text(-200, 14, '0', {
            fontFamily: 'Baloo 2, sans-serif',
            fontSize: '64px',
            fontStyle: '800',
            color: '#FFF8ED'
        }).setOrigin(0.5);
        hudContainer.add(this.scoreText);

        // Column Divider 1
        const div1 = this.add.graphics();
        div1.lineStyle(1.5, 0xFFFFFF, 0.2);
        div1.lineBetween(-100, -42, -100, 42);
        hudContainer.add(div1);

        // Column 2: MOVES LEFT (Label: 20px, Digits: 66px)
        const movesLabel = this.add.text(0, -32, 'MOVES LEFT', {
            fontFamily: 'Poppins, sans-serif',
            fontSize: '20px',
            fontStyle: '700',
            color: '#FF4D6D'
        }).setOrigin(0.5);
        movesLabel.setLetterSpacing(2);
        hudContainer.add(movesLabel);

        this.movesText = this.add.text(0, 14, '15', {
            fontFamily: 'Baloo 2, sans-serif',
            fontSize: '66px',
            fontStyle: '800',
            color: '#FF4D6D'
        }).setOrigin(0.5);
        hudContainer.add(this.movesText);

        // Column Divider 2
        const div2 = this.add.graphics();
        div2.lineStyle(1.5, 0xFFFFFF, 0.2);
        div2.lineBetween(100, -42, 100, 42);
        hudContainer.add(div2);

        // Column 3: GOAL (Label: 20px, Digits: 64px)
        const goalLabel = this.add.text(200, -32, 'GOAL', {
            fontFamily: 'Poppins, sans-serif',
            fontSize: '20px',
            fontStyle: '700',
            color: '#FFC93C'
        }).setOrigin(0.5);
        goalLabel.setLetterSpacing(2);
        hudContainer.add(goalLabel);

        const goalVal = this.add.text(200, 14, '1000', {
            fontFamily: 'Baloo 2, sans-serif',
            fontSize: '64px',
            fontStyle: '800',
            color: '#FFC93C'
        }).setOrigin(0.5);
        hudContainer.add(goalVal);

        // 3. Score Progress Bar directly under HUD
        const barWidth = 660;
        const barX = width / 2;
        const barY = 168;

        const progressTrack = this.add.graphics();
        progressTrack.fillStyle(0x000000, 0.4);
        progressTrack.fillRoundedRect(barX - barWidth / 2, barY, barWidth, 14, 7);

        this.progressBarFill = this.add.graphics();
        this.updateProgressBar(0);
    }

    /**
     * Update Progress Bar fill (Nectar->Tangerine gradient)
     */
    updateProgressBar(ratio) {
        const clamped = Math.min(1.0, Math.max(0, ratio));
        const barWidth = 660;
        const barX = this.scale.width / 2;
        const barY = 168;
        const fillWidth = Math.max(14, barWidth * clamped);

        this.progressBarFill.clear();
        if (clamped > 0) {
            this.progressBarFill.fillStyle(0xFFC93C, 1);
            this.progressBarFill.fillRoundedRect(barX - barWidth / 2, barY, fillWidth, 14, 7);
        }
    }

    onTileClicked(pointer, gameObject) {
        if (this.isGameOver || this.grid.isProcessing) return;
        if (!gameObject || typeof gameObject.row !== 'number') return;

        const clickedTile = gameObject;

        if (!this.selectedTile) {
            this.selectTile(clickedTile);
            return;
        }

        if (this.selectedTile === clickedTile) {
            this.clearSelection();
            return;
        }

        if (this.grid.areAdjacent(this.selectedTile, clickedTile)) {
            const tileA = this.selectedTile;
            const tileB = clickedTile;

            this.clearSelection();

            this.grid.swapTiles(tileA, tileB, (isValid, scoreGained) => {
                if (isValid) {
                    this.movesLeft--;
                    this.updateMovesDisplay();
                    this.addScore(scoreGained);
                    this.checkGameStatus();
                }
            });
        } else {
            this.selectTile(clickedTile);
        }
    }

    selectTile(tile) {
        this.selectedTile = tile;
        this.selectionFrame.setPosition(tile.x, tile.y);
        this.selectionFrame.setVisible(true);
    }

    clearSelection() {
        this.selectedTile = null;
        this.selectionFrame.setVisible(false);
    }

    addScore(amount) {
        this.score += amount;
        this.tweens.add({
            targets: this,
            displayedScore: this.score,
            duration: 350,
            ease: 'Power1',
            onUpdate: () => {
                const cur = Math.floor(this.displayedScore);
                this.scoreText.setText(cur.toString());
                this.updateProgressBar(cur / this.targetScore);
            }
        });
    }

    updateMovesDisplay() {
        this.movesText.setText(this.movesLeft.toString());
        this.tweens.add({
            targets: this.movesText,
            scaleX: 1.25,
            scaleY: 1.25,
            duration: 120,
            yoyo: true,
            ease: 'Back.easeOut'
        });
    }

    createMatchParticles(x, y) {
        for (let i = 0; i < 6; i++) {
            const p = this.add.image(x, y, 'particle').setDisplaySize(18, 18).setDepth(20);
            const angle = (Math.PI * 2 / 6) * i;
            const dist = Phaser.Math.Between(30, 60);

            this.tweens.add({
                targets: p,
                x: x + Math.cos(angle) * dist,
                y: y + Math.sin(angle) * dist,
                alpha: 0,
                scaleX: 0.2,
                scaleY: 0.2,
                duration: 250,
                ease: 'Cubic.easeOut',
                onComplete: () => p.destroy()
            });
        }
    }

    checkGameStatus() {
        if (this.score >= this.targetScore) {
            this.isGameOver = true;
            this.time.delayedCall(300, () => {
                this.scene.start('GameOverScene', { win: true, score: this.score });
            });
        } else if (this.movesLeft <= 0) {
            this.isGameOver = true;
            this.time.delayedCall(300, () => {
                this.scene.start('GameOverScene', { win: false, score: this.score });
            });
        }
    }
}
