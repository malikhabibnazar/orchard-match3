/**
 * Tile Prefab Class
 * Extends Phaser.GameObjects.Sprite to represent individual Fruit Tiles.
 */
export default class Tile extends Phaser.GameObjects.Sprite {
    /**
     * @param {Phaser.Scene} scene - Phaser Scene instance
     * @param {number} x - Pixel X
     * @param {number} y - Pixel Y
     * @param {number} row - Grid row (0 to 5)
     * @param {number} col - Grid column (0 to 5)
     * @param {number} typeIndex - Fruit type index (0: Apple, 1: Orange, 2: Grape, 3: Cherry, 4: Green Apple)
     * @param {string} textureKey - Fruit texture key
     */
    constructor(scene, x, y, row, col, typeIndex, textureKey) {
        super(scene, x, y, textureKey);

        this.scene = scene;
        this.row = row;
        this.col = col;
        this.typeIndex = typeIndex;
        this.textureKey = textureKey;
        this.isSelected = false;

        // Enable interactive pointer cursor
        this.setInteractive({ useHandCursor: true });
        
        // Add to display list
        scene.add.existing(this);

        // Standard scaling (80x80px fit inside cell pitch)
        this.setDisplaySize(80, 80);
    }

    setGridPosition(row, col) {
        this.row = row;
        this.col = col;
    }

    /**
     * Move smoothly to pixel coordinates (150-200ms ease swap animation)
     */
    moveTo(targetX, targetY, duration = 180, onComplete = null) {
        return this.scene.tweens.add({
            targets: this,
            x: targetX,
            y: targetY,
            duration: duration,
            ease: 'Cubic.easeInOut',
            onComplete: () => {
                if (onComplete) onComplete();
            }
        });
    }

    /**
     * Quick scale-down + fade destruction effect (120ms)
     */
    destroyWithAnim(onComplete = null) {
        if (this.scene.createMatchParticles) {
            this.scene.createMatchParticles(this.x, this.y);
        }

        this.scene.tweens.add({
            targets: this,
            scaleX: 0,
            scaleY: 0,
            alpha: 0,
            duration: 140,
            ease: 'Power2.easeIn',
            onComplete: () => {
                if (onComplete) onComplete();
                this.destroy();
            }
        });
    }
}
