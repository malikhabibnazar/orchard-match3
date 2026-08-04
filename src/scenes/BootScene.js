import { ASSETS } from '../assets.js';

/**
 * BootScene
 * Loads all Base64 SVG assets directly into Phaser 3 Texture Manager.
 * Playable Ad Best Practice: Using native Image objects with textures.addImage
 * completely bypasses XHR network loaders, eliminating data URI warnings and ensuring instant offline loading.
 */
export default class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        // Display loading text indicator
        const loadingText = this.add.text(400, 500, 'Loading Closet...', {
            fontFamily: 'Segoe UI, Arial, sans-serif',
            fontSize: '32px',
            color: '#FFFFFF',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        this.tweens.add({
            targets: loadingText,
            alpha: 0.3,
            duration: 600,
            yoyo: true,
            repeat: -1
        });
    }

    create() {
        const keys = Object.keys(ASSETS);
        let loadedCount = 0;

        keys.forEach(key => {
            if (this.textures.exists(key)) {
                loadedCount++;
                if (loadedCount === keys.length) {
                    this.scene.start('MenuScene');
                }
                return;
            }

            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                canvas.width = img.width || 100;
                canvas.height = img.height || 100;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0);
                
                this.textures.addCanvas(key, canvas);

                loadedCount++;
                if (loadedCount === keys.length) {
                    this.scene.start('MenuScene');
                }
            };
            img.onerror = (err) => {
                console.error('Failed to render SVG asset:', key, err);
            };
            img.src = ASSETS[key];
        });
    }
}

