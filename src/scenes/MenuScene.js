/**
 * MenuScene - Orchard Match-3 Start Screen
 * Clean CTA button with extra-large PLAY NOW font size (64px) for maximum legibility,
 * perfectly centered inside a generous 110px button box without overflow.
 */
export default class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        const { width, height } = this.scale;

        // Radial Background with signature ambient glowing blobs
        this.add.image(width / 2, height / 2, 'orchard_bg').setDisplaySize(width, height);

        // 1. Top Kicker Line (18px)
        const kickerText = this.add.text(width / 2, 75, 'ORCHARD STUDIOS', {
            fontFamily: 'Poppins, sans-serif',
            fontSize: '18px',
            fontStyle: '700',
            color: '#FFC93C'
        }).setOrigin(0.5);
        kickerText.setLetterSpacing(4);

        // 2. Title Banner Container (64px / 72px)
        const titleContainer = this.add.container(width / 2, 175);

        const titleLine1 = this.add.text(0, -36, 'ORCHARD', {
            fontFamily: 'Baloo 2, sans-serif',
            fontSize: '64px',
            fontStyle: '800',
            color: '#FFF8ED',
            stroke: '#1E1233',
            strokeThickness: 8
        }).setOrigin(0.5);
        titleContainer.add(titleLine1);

        const titleLine2 = this.add.text(0, 32, 'MATCH-3', {
            fontFamily: 'Baloo 2, sans-serif',
            fontSize: '72px',
            fontStyle: '800',
            color: '#FFC93C',
            stroke: '#1E1233',
            strokeThickness: 10
        }).setOrigin(0.5);
        titleContainer.add(titleLine2);

        // Subtitle Line (24px)
        const subtitleText = this.add.text(width / 2, 268, 'Fruit Frenzy Playable', {
            fontFamily: 'Poppins, sans-serif',
            fontSize: '24px',
            fontStyle: '600',
            color: '#D0C4E8'
        }).setOrigin(0.5);

        // 3. Preview Strip of 4 Fruit Tiles (Apple, Orange, Grape, Cherry)
        const fruitKeys = ['apple', 'orange', 'grape', 'cherry'];
        const stripY = 355;
        const stripStartX = width / 2 - 144;
        const spacingX = 96;

        fruitKeys.forEach((key, idx) => {
            const posX = stripStartX + idx * spacingX;
            const bgSlot = this.add.image(posX, stripY, 'tile_bg').setDisplaySize(76, 76);
            const fruitTile = this.add.image(posX, stripY, key).setDisplaySize(72, 72);

            // Subtle bobbing animation
            this.tweens.add({
                targets: [bgSlot, fruitTile],
                y: stripY + (idx % 2 === 0 ? -6 : 6),
                duration: 1200 + idx * 150,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
        });

        // 4. How To Play Card Container
        const cardY = 515;
        const cardContainer = this.add.container(width / 2, cardY);

        // Translucent panel background
        const cardBg = this.add.graphics();
        cardBg.fillStyle(0xFFFFFF, 0.08);
        cardBg.fillRoundedRect(-320, -65, 640, 150, 22);
        cardBg.lineStyle(1.5, 0xFFFFFF, 0.16);
        cardBg.strokeRoundedRect(-320, -65, 640, 150, 22);
        cardContainer.add(cardBg);

        // Overlapping Pill Badge (Guava #FF4D6D background, 16px)
        const badgeContainer = this.add.container(-190, -65);
        const badgeBg = this.add.graphics();
        badgeBg.fillStyle(0xFF4D6D, 1);
        badgeBg.fillRoundedRect(-85, -18, 170, 36, 18);
        badgeContainer.add(badgeBg);

        const badgeText = this.add.text(0, 0, 'HOW TO PLAY', {
            fontFamily: 'Poppins, sans-serif',
            fontSize: '16px',
            fontStyle: '700',
            color: '#FFFFFF'
        }).setOrigin(0.5);
        badgeText.setLetterSpacing(1.5);
        badgeContainer.add(badgeText);
        cardContainer.add(badgeContainer);

        // Instruction Text Lines (22px)
        const line1 = this.add.text(0, -12, 'Swap adjacent fruit to match 3 or more.', {
            fontFamily: 'Poppins, sans-serif',
            fontSize: '22px',
            fontStyle: '600',
            color: '#FFF8ED',
            align: 'center'
        }).setOrigin(0.5);

        const line2 = this.add.text(0, 28, 'Score 1,000 points within 15 moves to win.', {
            fontFamily: 'Poppins, sans-serif',
            fontSize: '22px',
            fontStyle: '600',
            color: '#FFF8ED',
            align: 'center'
        }).setOrigin(0.5);

        cardContainer.add(line1);
        cardContainer.add(line2);

        // 5. Primary CTA Button ("PLAY NOW" - 64px font size inside 110px button box)
        const playBtnContainer = this.add.container(width / 2, 860);

        // Solid Lime Green Button background (Width 660px, Height 110px)
        const btnBg = this.add.graphics();
        btnBg.fillStyle(0x8AC926, 1);
        btnBg.fillRoundedRect(-330, -55, 660, 110, 28);
        btnBg.lineStyle(3.5, 0xFFFFFF, 0.65);
        btnBg.strokeRoundedRect(-330, -55, 660, 110, 28);
        playBtnContainer.add(btnBg);

        const playText = this.add.text(0, 3, 'PLAY NOW', {
            fontFamily: 'Baloo 2, sans-serif',
            fontSize: '64px',
            fontStyle: '800',
            color: '#1E1233'
        }).setOrigin(0.5);
        playBtnContainer.add(playText);

        // Caption under CTA button (18px)
        const captionText = this.add.text(width / 2, 948, 'No sign-in required', {
            fontFamily: 'Poppins, sans-serif',
            fontSize: '18px',
            fontStyle: '500',
            color: '#D0C4E8',
            opacity: 0.85
        }).setOrigin(0.5);

        // Interactivity
        const hitArea = new Phaser.Geom.Rectangle(-330, -55, 660, 110);
        playBtnContainer.setInteractive(hitArea, Phaser.Geom.Rectangle.Contains);
        playBtnContainer.cursor = 'pointer';

        this.tweens.add({
            targets: playBtnContainer,
            scaleX: 1.03,
            scaleY: 1.03,
            duration: 800,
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
    }
}
