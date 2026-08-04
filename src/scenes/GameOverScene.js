/**
 * GameOverScene - Orchard Match-3 Win / Defeat Screen
 * Displays falling confetti layer, party popper celebration icon,
 * Baloo 2 "YOU WIN!" headline in Nectar Gold (70px),
 * nested dark Final Score box (76px score), subtext below final score box,
 * clean Lime green "PLAY AGAIN" CTA (64px text inside 110px box), and translucent "Home Screen" secondary CTA.
 */
export default class GameOverScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameOverScene' });
    }

    init(data) {
        this.win = data.win || false;
        this.score = data.score || 0;
    }

    create() {
        const { width, height } = this.scale;

        // Background
        this.add.image(width / 2, height / 2, 'orchard_bg').setDisplaySize(width, height);

        // 1. Confetti Layer (Win condition)
        if (this.win) {
            this.createConfetti(width, height);
        }

        // 2. Win / Defeat Card Container
        const cardY = 410;
        const cardContainer = this.add.container(width / 2, cardY);

        // Card Panel Background (height 490px)
        const cardBg = this.add.graphics();
        cardBg.fillStyle(0x1E1233, 0.82);
        cardBg.fillRoundedRect(-320, -230, 640, 490, 26);
        cardBg.lineStyle(2, this.win ? 0xFFC93C : 0xFF4D6D, 0.85);
        cardBg.strokeRoundedRect(-320, -230, 640, 490, 26);
        cardContainer.add(cardBg);

        // Party Popper Icon 🎉 (Win) or Fruit Icon (Lose)
        if (this.win) {
            const popper = this.add.image(0, -160, 'party_popper').setDisplaySize(92, 92);
            cardContainer.add(popper);
        } else {
            const fruitIcon = this.add.image(0, -160, 'cherry').setDisplaySize(85, 85);
            cardContainer.add(fruitIcon);
        }

        // Headline Text ("YOU WIN!" - 70px font size)
        const titleText = this.add.text(0, -78, this.win ? 'YOU WIN!' : 'OUT OF MOVES!', {
            fontFamily: 'Baloo 2, sans-serif',
            fontSize: '70px',
            fontStyle: '800',
            color: this.win ? '#FFC93C' : '#FF4D6D',
            stroke: '#1E1233',
            strokeThickness: 10
        }).setOrigin(0.5);
        cardContainer.add(titleText);

        // Nested Dark "FINAL SCORE" Box (Box containing FINAL SCORE label + big score value)
        const scoreBoxBg = this.add.graphics();
        scoreBoxBg.fillStyle(0x0F031E, 0.85);
        scoreBoxBg.fillRoundedRect(-250, -20, 500, 136, 22);
        scoreBoxBg.lineStyle(1.5, 0xFFFFFF, 0.15);
        scoreBoxBg.strokeRoundedRect(-250, -20, 500, 136, 22);
        cardContainer.add(scoreBoxBg);

        // FINAL SCORE label (20px)
        const scoreLabel = this.add.text(0, 4, 'FINAL SCORE', {
            fontFamily: 'Poppins, sans-serif',
            fontSize: '20px',
            fontStyle: '700',
            color: '#FFF8ED'
        }).setOrigin(0.5);
        scoreLabel.setLetterSpacing(2);
        cardContainer.add(scoreLabel);

        // Final Score Value (76px Baloo 2)
        const scoreVal = this.add.text(0, 56, this.score.toString(), {
            fontFamily: 'Baloo 2, sans-serif',
            fontSize: '76px',
            fontStyle: '800',
            color: '#FFF8ED'
        }).setOrigin(0.5);
        cardContainer.add(scoreVal);

        // Supporting Copy MOVED INSIDE THE CARD PANEL BELOW THE FINAL SCORE BOX (24px)
        const copyText = this.add.text(0, 160, this.win ? 'Fruitopia champion — you hit 1,000 points!' : 'Close call! Try again to hit 1,000 points!', {
            fontFamily: 'Poppins, sans-serif',
            fontSize: '24px',
            fontStyle: '600',
            color: '#E0D8F0',
            align: 'center'
        }).setOrigin(0.5);
        cardContainer.add(copyText);

        // 3. CTA 1: "PLAY AGAIN" Lime Green Button (64px font size inside 110px box)
        const playBtnContainer = this.add.container(width / 2, 780);

        const playBg = this.add.graphics();
        playBg.fillStyle(0x8AC926, 1);
        playBg.fillRoundedRect(-330, -55, 660, 110, 28);
        playBg.lineStyle(3.5, 0xFFFFFF, 0.65);
        playBg.strokeRoundedRect(-330, -55, 660, 110, 28);
        playBtnContainer.add(playBg);

        const playText = this.add.text(0, 3, 'PLAY AGAIN', {
            fontFamily: 'Baloo 2, sans-serif',
            fontSize: '64px',
            fontStyle: '800',
            color: '#1E1233'
        }).setOrigin(0.5);
        playBtnContainer.add(playText);

        const playHitArea = new Phaser.Geom.Rectangle(-330, -55, 660, 110);
        playBtnContainer.setInteractive(playHitArea, Phaser.Geom.Rectangle.Contains);
        playBtnContainer.cursor = 'pointer';

        this.tweens.add({
            targets: playBtnContainer,
            scaleX: 1.03,
            scaleY: 1.03,
            duration: 750,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        playBtnContainer.on('pointerdown', () => {
            this.tweens.add({
                targets: playBtnContainer,
                scaleX: 0.94,
                scaleY: 0.94,
                duration: 100,
                yoyo: true,
                onComplete: () => {
                    this.scene.start('GameScene');
                }
            });
        });

        // 4. CTA 2: "HOME SCREEN" Translucent Secondary Button (26px)
        const homeBtnContainer = this.add.container(width / 2, 895);

        const homeBg = this.add.graphics();
        homeBg.fillStyle(0xFFFFFF, 0.08);
        homeBg.fillRoundedRect(-310, -32, 620, 64, 20);
        homeBg.lineStyle(1.5, 0xFFFFFF, 0.28);
        homeBg.strokeRoundedRect(-310, -32, 620, 64, 20);
        homeBtnContainer.add(homeBg);

        const homeIcon = this.add.image(-90, 0, 'home_icon').setDisplaySize(28, 28);
        homeBtnContainer.add(homeIcon);

        const homeText = this.add.text(10, 0, 'Home Screen', {
            fontFamily: 'Poppins, sans-serif',
            fontSize: '26px',
            fontStyle: '600',
            color: '#FFF8ED'
        }).setOrigin(0.5);
        homeBtnContainer.add(homeText);

        const homeHitArea = new Phaser.Geom.Rectangle(-310, -32, 620, 64);
        homeBtnContainer.setInteractive(homeHitArea, Phaser.Geom.Rectangle.Contains);
        homeBtnContainer.cursor = 'pointer';

        homeBtnContainer.on('pointerover', () => {
            this.tweens.add({ targets: homeBtnContainer, scaleX: 1.03, scaleY: 1.03, duration: 150 });
        });

        homeBtnContainer.on('pointerout', () => {
            this.tweens.add({ targets: homeBtnContainer, scaleX: 1.0, scaleY: 1.0, duration: 150 });
        });

        homeBtnContainer.on('pointerdown', () => {
            this.tweens.add({
                targets: homeBtnContainer,
                scaleX: 0.94,
                scaleY: 0.94,
                duration: 100,
                yoyo: true,
                onComplete: () => {
                    this.scene.start('MenuScene');
                }
            });
        });
    }

    /**
     * Confetti Layer (35 falling rotated rectangles in accent palette)
     */
    createConfetti(width, height) {
        const colors = [0xFFC93C, 0xFF6B35, 0xFF4D6D, 0x8AC926, 0xFFF8ED];

        for (let i = 0; i < 35; i++) {
            const startX = Phaser.Math.Between(40, width - 40);
            const startY = Phaser.Math.Between(-100, -20);
            const confettiColor = Phaser.Utils.Array.GetRandom(colors);
            const rectW = Phaser.Math.Between(10, 16);
            const rectH = Phaser.Math.Between(14, 24);

            const confetti = this.add.graphics();
            confetti.fillStyle(confettiColor, 0.9);
            confetti.fillRoundedRect(-rectW / 2, -rectH / 2, rectW, rectH, 3);
            confetti.setPosition(startX, startY);
            confetti.setAngle(Phaser.Math.Between(0, 360));
            confetti.setDepth(1);

            const fallDuration = Phaser.Math.Between(2200, 3800);
            const delay = Phaser.Math.Between(0, 1500);

            this.tweens.add({
                targets: confetti,
                y: height + 50,
                x: startX + Phaser.Math.Between(-60, 60),
                angle: confetti.angle + Phaser.Math.Between(360, 720),
                duration: fallDuration,
                delay: delay,
                repeat: -1,
                ease: 'Linear'
            });
        }
    }
}
