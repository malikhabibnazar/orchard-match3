import fs from 'fs';

const phaserCode = fs.readFileSync('phaser.min.js', 'utf8');

const gameHtml = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>Orchard Match-3 - AppLovin Playable Ad</title>
    <meta name="description" content="Single-file AppLovin Playable Ad for Orchard Match-3 with inlined Phaser 3 library, base64 assets, and zero external dependencies.">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
    
    <style>
        :root {
            --ink-plum: #1E1233;
            --velvet:   #3C1F5E;
            --nectar:   #FFC93C;
            --tangerine:#FF6B35;
            --guava:    #FF4D6D;
            --lime:     #8AC926;
            --cream:    #FFF8ED;
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            user-select: none;
            -webkit-user-select: none;
            -webkit-touch-callout: none;
        }

        html, body {
            width: 100%;
            height: 100%;
            margin: 0;
            padding: 0;
            overflow: hidden;
            display: flex;
            justify-content: center;
            align-items: center;
            background: radial-gradient(120% 100% at 50% -10%, var(--velvet) 0%, var(--ink-plum) 55%, #0f0a1d 100%);
            font-family: 'Baloo 2', 'Poppins', 'Segoe UI', Arial, sans-serif;
        }

        #game-container {
            width: 100%;
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            overflow: hidden;
        }

        canvas {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
            box-shadow: 0 12px 48px rgba(0, 0, 0, 0.65);
            border-radius: 16px;
        }
    </style>

    <!-- Inlined Phaser 3.70.0 Minified Engine Library -->
    <script>
    ${phaserCode}
    </script>
</head>
<body>
    <div id="game-container"></div>

    <!-- Inlined Game Logic & Base64 Assets -->
    <script>
        function svgToBase64(svgString) {
            const utf8Bytes = new TextEncoder().encode(svgString);
            let binary = '';
            for (let i = 0; i < utf8Bytes.byteLength; i++) {
                binary += String.fromCharCode(utf8Bytes[i]);
            }
            return 'data:image/svg+xml;base64,' + btoa(binary);
        }

        const appleSVG = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><defs><linearGradient id="appleGrad" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#ff7a8a"/><stop offset="100%" stop-color="#e63950"/></linearGradient></defs><rect x="4" y="4" width="92" height="92" rx="18" fill="url(#appleGrad)" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/><ellipse cx="28" cy="22" rx="18" ry="10" fill="rgba(255,255,255,0.35)" transform="rotate(-15 28 22)"/><g transform="translate(50, 54)"><path d="M 0 -18 Q 6 -28 10 -32" stroke="#4A2810" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M 2 -22 Q 16 -32 20 -20 Q 10 -14 2 -22 Z" fill="#8AC926" stroke="#2D5A00" stroke-width="1.5"/><path d="M 0 -16 C -18 -16, -30 -4, -30 12 C -30 28, -14 34, 0 28 C 14 34, 30 28, 30 12 C 30 -4, 18 -16, 0 -16 Z" fill="#FF1A40" stroke="#1A0008" stroke-width="3"/><path d="M -18 -4 C -24 4, -22 16, -18 20" stroke="#FFA3B0" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/></g></svg>\`;
        const orangeSVG = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><defs><linearGradient id="orangeGrad" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#ffb648"/><stop offset="100%" stop-color="#fb8500"/></linearGradient></defs><rect x="4" y="4" width="92" height="92" rx="18" fill="url(#orangeGrad)" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/><ellipse cx="28" cy="22" rx="18" ry="10" fill="rgba(255,255,255,0.35)" transform="rotate(-15 28 22)"/><g transform="translate(50, 54)"><path d="M 0 -22 Q 14 -30 18 -18 Q 8 -12 0 -22 Z" fill="#8AC926" stroke="#2D5A00" stroke-width="1.5"/><circle cx="0" cy="4" r="27" fill="#FF9100" stroke="#1A0008" stroke-width="3"/><circle cx="-10" cy="-6" r="1.5" fill="#E65100" opacity="0.6"/><circle cx="12" cy="8" r="1.5" fill="#E65100" opacity="0.6"/><circle cx="-6" cy="16" r="1.5" fill="#E65100" opacity="0.6"/><path d="M -16 -12 A 20 20 0 0 1 0 -22" stroke="#FFE0B2" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.9"/></g></svg>\`;
        const grapeSVG = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><defs><linearGradient id="grapeGrad" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#b78bff"/><stop offset="100%" stop-color="#7b3fe4"/></linearGradient></defs><rect x="4" y="4" width="92" height="92" rx="18" fill="url(#grapeGrad)" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/><ellipse cx="28" cy="22" rx="18" ry="10" fill="rgba(255,255,255,0.35)" transform="rotate(-15 28 22)"/><g transform="translate(50, 50)"><path d="M 0 -22 Q -4 -30 -10 -32 M 0 -22 Q 8 -28 14 -26" stroke="#4A2810" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M 2 -22 Q -12 -28 -14 -16 Q -2 -14 2 -22 Z" fill="#8AC926" stroke="#2D5A00" stroke-width="1.5"/><circle cx="-12" cy="-10" r="10" fill="#9C27B0" stroke="#1A0008" stroke-width="2.5"/><circle cx="12" cy="-10" r="10" fill="#9C27B0" stroke="#1A0008" stroke-width="2.5"/><circle cx="0" cy="-12" r="10.5" fill="#AB47BC" stroke="#1A0008" stroke-width="2.5"/><circle cx="-7" cy="4" r="10" fill="#8E24AA" stroke="#1A0008" stroke-width="2.5"/><circle cx="7" cy="4" r="10" fill="#8E24AA" stroke="#1A0008" stroke-width="2.5"/><circle cx="0" cy="18" r="9.5" fill="#7B1FA2" stroke="#1A0008" stroke-width="2.5"/><circle cx="-3" cy="-15" r="2.5" fill="#E1BEE7"/><circle cx="-15" cy="-13" r="2" fill="#E1BEE7"/><circle cx="9" cy="-13" r="2" fill="#E1BEE7"/></g></svg>\`;
        const cherrySVG = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><defs><linearGradient id="cherryGrad" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#ff5f7e"/><stop offset="100%" stop-color="#c81e4e"/></linearGradient></defs><rect x="4" y="4" width="92" height="92" rx="18" fill="url(#cherryGrad)" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/><ellipse cx="28" cy="22" rx="18" ry="10" fill="rgba(255,255,255,0.35)" transform="rotate(-15 28 22)"/><g transform="translate(50, 52)"><path d="M -14 12 Q -8 -18 4 -32 Q 12 -18 16 12" stroke="#388E3C" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M 4 -32 Q 18 -36 22 -24 Q 10 -20 4 -32 Z" fill="#8AC926" stroke="#2D5A00" stroke-width="1.5"/><circle cx="-14" cy="14" r="15" fill="#D50000" stroke="#1A0008" stroke-width="3"/><circle cx="-18" cy="9" r="3.5" fill="#FF8A80" opacity="0.9"/><circle cx="16" cy="14" r="15" fill="#C51162" stroke="#1A0008" stroke-width="3"/><circle cx="12" cy="9" r="3.5" fill="#FF8A80" opacity="0.9"/></g></svg>\`;
        const greenAppleSVG = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><defs><linearGradient id="gAppleGrad" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#c6ec6e"/><stop offset="100%" stop-color="#8ac926"/></linearGradient></defs><rect x="4" y="4" width="92" height="92" rx="18" fill="url(#gAppleGrad)" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/><ellipse cx="28" cy="22" rx="18" ry="10" fill="rgba(255,255,255,0.35)" transform="rotate(-15 28 22)"/><g transform="translate(50, 54)"><path d="M 0 -18 Q 6 -28 10 -32" stroke="#4A2810" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M 2 -22 Q 16 -32 20 -20 Q 10 -14 2 -22 Z" fill="#689F38" stroke="#1B5E20" stroke-width="1.5"/><path d="M 0 -16 C -18 -16, -30 -4, -30 12 C -30 28, -14 34, 0 28 C 14 34, 30 28, 30 12 C 30 -4, 18 -16, 0 -16 Z" fill="#7CB342" stroke="#1A0008" stroke-width="3"/><path d="M -18 -4 C -24 4, -22 16, -18 20" stroke="#DCEDC8" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/></g></svg>\`;
        const tileSelectSVG = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><rect x="2" y="2" width="96" height="96" rx="20" fill="none" stroke="#FFF8ED" stroke-width="6"/><rect x="6" y="6" width="88" height="88" rx="16" fill="rgba(255, 248, 237, 0.15)"/></svg>\`;
        const tileBgSVG = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><rect x="4" y="4" width="92" height="92" rx="18" fill="rgba(0, 0, 0, 0.25)" stroke="rgba(255, 255, 255, 0.08)" stroke-width="1.5"/></svg>\`;
        const partyPopperSVG = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><g transform="translate(50, 50)"><path d="M -30 25 L 10 -25 L 30 -10 L -15 35 Z" fill="#FFC93C" stroke="#1E1233" stroke-width="3"/><path d="M -15 7 L 15 -10 L 22 -3 L -8 14 Z" fill="#FF6B35"/><path d="M -30 25 L -20 12 L -5 20 L -15 35 Z" fill="#FF4D6D"/><path d="M 12 -30 C 20 -40, 35 -35, 28 -20" stroke="#FF4D6D" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M 25 -15 C 38 -25, 42 -10, 32 0" stroke="#8AC926" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M 0 -35 C -5 -45, 10 -48, 15 -38" stroke="#00F2FE" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="35" cy="-35" r="4" fill="#FFC93C"/><circle cx="-5" cy="-42" r="3" fill="#FF4D6D"/><circle cx="42" cy="-18" r="3.5" fill="#8AC926"/><polygon points="18,-45 22,-38 28,-38 23,-33 25,-26 18,-30 11,-26 13,-33 8,-38 14,-38" fill="#FFC93C"/></g></svg>\`;
        const homeIconSVG = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><path d="M 50 14 L 14 46 L 25 46 L 25 82 C 25 85 28 88 31 88 L 44 88 L 44 60 L 56 60 L 56 88 L 69 88 C 72 88 75 85 75 82 L 75 46 L 86 46 Z" fill="#FFF8ED" /></svg>\`;
        const particleSVG = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30" width="30" height="30"><circle cx="15" cy="15" r="10" fill="#FFC93C" /><circle cx="15" cy="15" r="5" fill="#FFF8ED" /></svg>\`;
        const orchardBgSVG = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000"><defs><radialGradient id="bgGrad" cx="50%" cy="-10%" r="120%"><stop offset="0%" stop-color="#3C1F5E"/><stop offset="55%" stop-color="#1E1233"/><stop offset="100%" stop-color="#0f0a1d"/></radialGradient><filter id="blobBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="60"/></filter></defs><rect width="800" height="1000" fill="url(#bgGrad)"/><circle cx="120" cy="120" r="220" fill="#FF4D6D" opacity="0.25" filter="url(#blobBlur)"/><circle cx="680" cy="880" r="250" fill="#FFC93C" opacity="0.2" filter="url(#blobBlur)"/><ellipse cx="400" cy="220" rx="300" ry="120" fill="#FF6B35" opacity="0.15" filter="url(#blobBlur)"/></svg>\`;

        const ASSETS = {
            apple: svgToBase64(appleSVG),
            orange: svgToBase64(orangeSVG),
            grape: svgToBase64(grapeSVG),
            cherry: svgToBase64(cherrySVG),
            green_apple: svgToBase64(greenAppleSVG),
            tile_bg: svgToBase64(tileBgSVG),
            tile_select: svgToBase64(tileSelectSVG),
            party_popper: svgToBase64(partyPopperSVG),
            home_icon: svgToBase64(homeIconSVG),
            particle: svgToBase64(particleSVG),
            orchard_bg: svgToBase64(orchardBgSVG)
        };

        const TILE_TYPES = ['apple', 'orange', 'grape', 'cherry', 'green_apple'];

        // Tile Prefab
        class Tile extends Phaser.GameObjects.Sprite {
            constructor(scene, x, y, row, col, typeIndex, textureKey) {
                super(scene, x, y, textureKey);
                this.scene = scene; this.row = row; this.col = col;
                this.typeIndex = typeIndex; this.textureKey = textureKey;
                this.setInteractive({ useHandCursor: true });
                scene.add.existing(this);
                this.setDisplaySize(80, 80);
            }
            setGridPosition(row, col) { this.row = row; this.col = col; }
            moveTo(targetX, targetY, duration = 180, onComplete = null) {
                return this.scene.tweens.add({
                    targets: this, x: targetX, y: targetY, duration, ease: 'Cubic.easeInOut',
                    onComplete: () => { if (onComplete) onComplete(); }
                });
            }
            destroyWithAnim(onComplete = null) {
                if (this.scene.createMatchParticles) this.scene.createMatchParticles(this.x, this.y);
                this.scene.tweens.add({
                    targets: this, scaleX: 0, scaleY: 0, alpha: 0, duration: 140, ease: 'Power2.easeIn',
                    onComplete: () => { if (onComplete) onComplete(); this.destroy(); }
                });
            }
        }

        // Grid Manager
        class Grid {
            constructor(scene, rows = 6, cols = 6, startX = 175, startY = 320, tileSize = 90) {
                this.scene = scene; this.rows = rows; this.cols = cols;
                this.startX = startX; this.startY = startY; this.tileSize = tileSize;
                this.matrix = []; this.bgSlots = []; this.isProcessing = false;
            }
            getPixelPos(row, col) { return { x: this.startX + col * this.tileSize, y: this.startY + row * this.tileSize }; }
            createBoard() {
                const containerWidth = this.cols * this.tileSize + 20;
                const containerHeight = this.rows * this.tileSize + 20;
                const boardBg = this.scene.add.graphics();
                boardBg.fillStyle(0x000000, 0.18);
                boardBg.fillRoundedRect(this.startX - 55, this.startY - 55, containerWidth, containerHeight, 24);
                boardBg.lineStyle(1.5, 0xFFFFFF, 0.12);
                boardBg.strokeRoundedRect(this.startX - 55, this.startY - 55, containerWidth, containerHeight, 24);

                for (let r = 0; r < this.rows; r++) {
                    this.matrix[r] = [];
                    for (let c = 0; c < this.cols; c++) {
                        const pos = this.getPixelPos(r, c);
                        const bgSlot = this.scene.add.image(pos.x, pos.y, 'tile_bg').setDisplaySize(84, 84);
                        this.bgSlots.push(bgSlot);

                        let typeIndex;
                        do { typeIndex = Phaser.Math.Between(0, TILE_TYPES.length - 1); } 
                        while (this.createsInitialMatch(r, c, typeIndex));

                        const tile = new Tile(this.scene, pos.x, pos.y, r, c, typeIndex, TILE_TYPES[typeIndex]);
                        this.matrix[r][c] = tile;
                    }
                }
            }
            createsInitialMatch(row, col, typeIndex) {
                if (col >= 2 && this.matrix[row][col - 1]?.typeIndex === typeIndex && this.matrix[row][col - 2]?.typeIndex === typeIndex) return true;
                if (row >= 2 && this.matrix[row - 1]?.[col]?.typeIndex === typeIndex && this.matrix[row - 2]?.[col]?.typeIndex === typeIndex) return true;
                return false;
            }
            areAdjacent(tileA, tileB) {
                const rDiff = Math.abs(tileA.row - tileB.row);
                const cDiff = Math.abs(tileA.col - tileB.col);
                return (rDiff === 1 && cDiff === 0) || (rDiff === 0 && cDiff === 1);
            }
            swapTiles(tileA, tileB, onComplete) {
                this.isProcessing = true;
                const posA = this.getPixelPos(tileA.row, tileA.col);
                const posB = this.getPixelPos(tileB.row, tileB.col);
                const rA = tileA.row, cA = tileA.col, rB = tileB.row, cB = tileB.col;
                this.matrix[rA][cA] = tileB; this.matrix[rB][cB] = tileA;
                tileA.setGridPosition(rB, cB); tileB.setGridPosition(rA, cA);

                let done = 0;
                const check = () => {
                    done++;
                    if (done === 2) {
                        const matches = this.findMatches();
                        if (matches.length > 0) {
                            this.processCascade(1, 0, (score) => {
                                this.isProcessing = false;
                                if (onComplete) onComplete(true, score);
                            });
                        } else {
                            this.matrix[rA][cA] = tileA; this.matrix[rB][cB] = tileB;
                            tileA.setGridPosition(rA, cA); tileB.setGridPosition(rA, cA);
                            let rev = 0;
                            tileA.moveTo(posA.x, posA.y, 180, () => { if (++rev === 2) { this.isProcessing = false; if (onComplete) onComplete(false, 0); } });
                            tileB.moveTo(posB.x, posB.y, 180, () => { if (++rev === 2) { this.isProcessing = false; if (onComplete) onComplete(false, 0); } });
                        }
                    }
                };
                tileA.moveTo(posB.x, posB.y, 180, check);
                tileB.moveTo(posA.x, posA.y, 180, check);
            }
            findMatches() {
                const set = new Set();
                for (let r = 0; r < this.rows; r++) {
                    let len = 1;
                    for (let c = 0; c < this.cols; c++) {
                        const curr = this.matrix[r][c], next = c < this.cols - 1 ? this.matrix[r][c + 1] : null;
                        if (curr && next && curr.typeIndex === next.typeIndex) len++;
                        else {
                            if (len >= 3) { for (let i = 0; i < len; i++) set.add(this.matrix[r][c - i]); }
                            len = 1;
                        }
                    }
                }
                for (let c = 0; c < this.cols; c++) {
                    let len = 1;
                    for (let r = 0; r < this.rows; r++) {
                        const curr = this.matrix[r][c], next = r < this.rows - 1 ? this.matrix[r + 1][c] : null;
                        if (curr && next && curr.typeIndex === next.typeIndex) len++;
                        else {
                            if (len >= 3) { for (let i = 0; i < len; i++) set.add(this.matrix[r - i][c]); }
                            len = 1;
                        }
                    }
                }
                return Array.from(set);
            }
            processCascade(multiplier = 1, accumulated = 0, onComplete = null) {
                const matches = this.findMatches();
                if (matches.length === 0) { if (onComplete) onComplete(accumulated); return; }
                const score = accumulated + (matches.length * 50 * multiplier);
                let count = 0;
                matches.forEach(t => {
                    this.matrix[t.row][t.col] = null;
                    t.destroyWithAnim(() => {
                        if (++count === matches.length) {
                            this.applyGravityAndRefill(() => this.processCascade(multiplier + 1, score, onComplete));
                        }
                    });
                });
            }
            applyGravityAndRefill(onComplete) {
                let maxT = 0, doneT = 0;
                const check = () => { if (++doneT >= maxT && onComplete) onComplete(); };
                for (let c = 0; c < this.cols; c++) {
                    let empty = 0;
                    for (let r = this.rows - 1; r >= 0; r--) {
                        if (this.matrix[r][c] === null) empty++;
                        else if (empty > 0) {
                            const t = this.matrix[r][c], targetRow = r + empty;
                            this.matrix[targetRow][c] = t; this.matrix[r][c] = null; t.setGridPosition(targetRow, c);
                            const p = this.getPixelPos(targetRow, c);
                            maxT++; t.moveTo(p.x, p.y, 220 + empty * 25, check);
                        }
                    }
                    for (let r = 0; r < empty; r++) {
                        const targetRow = r, spawnY = this.startY - (empty - r) * this.tileSize, p = this.getPixelPos(targetRow, c);
                        const typeIndex = Phaser.Math.Between(0, TILE_TYPES.length - 1);
                        const nTile = new Tile(this.scene, p.x, spawnY, targetRow, c, typeIndex, TILE_TYPES[typeIndex]);
                        this.matrix[targetRow][c] = nTile;
                        maxT++; nTile.moveTo(p.x, p.y, 260 + empty * 30, check);
                    }
                }
                if (maxT === 0 && onComplete) onComplete();
            }
        }

        // BootScene
        class BootScene extends Phaser.Scene {
            constructor() { super({ key: 'BootScene' }); }
            preload() {
                const text = this.add.text(400, 500, 'Loading Orchard...', { fontFamily: 'Baloo 2, Poppins, sans-serif', fontSize: '32px', color: '#FFF8ED', fontStyle: '700' }).setOrigin(0.5);
                this.tweens.add({ targets: text, alpha: 0.3, duration: 600, yoyo: true, repeat: -1 });
            }
            create() {
                const keys = Object.keys(ASSETS);
                let loaded = 0;
                keys.forEach(key => {
                    const img = new Image();
                    img.onload = () => {
                        const canvas = document.createElement('canvas');
                        canvas.width = img.width || 100; canvas.height = img.height || 100;
                        canvas.getContext('2d').drawImage(img, 0, 0);
                        this.textures.addCanvas(key, canvas);
                        if (++loaded === keys.length) this.scene.start('MenuScene');
                    };
                    img.src = ASSETS[key];
                });
            }
        }

        // MenuScene
        class MenuScene extends Phaser.Scene {
            constructor() { super({ key: 'MenuScene' }); }
            create() {
                const { width, height } = this.scale;
                this.add.image(width / 2, height / 2, 'orchard_bg').setDisplaySize(width, height);

                const kicker = this.add.text(width / 2, 75, 'ORCHARD STUDIOS', { fontFamily: 'Poppins, sans-serif', fontSize: '18px', fontStyle: '700', color: '#FFC93C' }).setOrigin(0.5);
                kicker.setLetterSpacing(4);

                const titleContainer = this.add.container(width / 2, 175);
                titleContainer.add(this.add.text(0, -36, 'ORCHARD', { fontFamily: 'Baloo 2, sans-serif', fontSize: '64px', fontStyle: '800', color: '#FFF8ED', stroke: '#1E1233', strokeThickness: 8 }).setOrigin(0.5));
                titleContainer.add(this.add.text(0, 32, 'MATCH-3', { fontFamily: 'Baloo 2, sans-serif', fontSize: '72px', fontStyle: '800', color: '#FFC93C', stroke: '#1E1233', strokeThickness: 10 }).setOrigin(0.5));

                this.add.text(width / 2, 268, 'Fruit Frenzy Playable', { fontFamily: 'Poppins, sans-serif', fontSize: '24px', fontStyle: '600', color: '#D0C4E8' }).setOrigin(0.5);

                const fruitKeys = ['apple', 'orange', 'grape', 'cherry'];
                fruitKeys.forEach((key, idx) => {
                    const posX = width / 2 - 144 + idx * 96;
                    const bgSlot = this.add.image(posX, 355, 'tile_bg').setDisplaySize(76, 76);
                    const fruit = this.add.image(posX, 355, key).setDisplaySize(72, 72);
                    this.tweens.add({ targets: [bgSlot, fruit], y: 355 + (idx % 2 === 0 ? -6 : 6), duration: 1200 + idx * 150, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
                });

                const cardContainer = this.add.container(width / 2, 515);
                const cardBg = this.add.graphics();
                cardBg.fillStyle(0xFFFFFF, 0.08); cardBg.fillRoundedRect(-320, -65, 640, 150, 22);
                cardBg.lineStyle(1.5, 0xFFFFFF, 0.16); cardBg.strokeRoundedRect(-320, -65, 640, 150, 22);
                cardContainer.add(cardBg);

                const badgeContainer = this.add.container(-190, -65);
                const badgeBg = this.add.graphics();
                badgeBg.fillStyle(0xFF4D6D, 1); badgeBg.fillRoundedRect(-85, -18, 170, 36, 18);
                badgeContainer.add(badgeBg);
                const badgeText = this.add.text(0, 0, 'HOW TO PLAY', { fontFamily: 'Poppins, sans-serif', fontSize: '16px', fontStyle: '700', color: '#FFF' }).setOrigin(0.5);
                badgeText.setLetterSpacing(1.5); badgeContainer.add(badgeText); cardContainer.add(badgeContainer);

                cardContainer.add(this.add.text(0, -12, 'Swap adjacent fruit to match 3 or more.', { fontFamily: 'Poppins, sans-serif', fontSize: '22px', fontStyle: '600', color: '#FFF8ED' }).setOrigin(0.5));
                cardContainer.add(this.add.text(0, 28, 'Score 1,000 points within 15 moves to win.', { fontFamily: 'Poppins, sans-serif', fontSize: '22px', fontStyle: '600', color: '#FFF8ED' }).setOrigin(0.5));

                // Clean Solid Lime Green PLAY NOW button (64px font size inside 110px button box)
                const playContainer = this.add.container(width / 2, 860);
                const btnBg = this.add.graphics(); btnBg.fillStyle(0x8AC926, 1); btnBg.fillRoundedRect(-330, -55, 660, 110, 28);
                btnBg.lineStyle(3.5, 0xFFFFFF, 0.65); btnBg.strokeRoundedRect(-330, -55, 660, 110, 28); playContainer.add(btnBg);
                playContainer.add(this.add.text(0, 3, 'PLAY NOW', { fontFamily: 'Baloo 2, sans-serif', fontSize: '64px', fontStyle: '800', color: '#1E1233' }).setOrigin(0.5));
                playContainer.setInteractive(new Phaser.Geom.Rectangle(-330, -55, 660, 110), Phaser.Geom.Rectangle.Contains);

                this.add.text(width / 2, 948, 'No sign-in required', { fontFamily: 'Poppins, sans-serif', fontSize: '18px', fontStyle: '500', color: '#D0C4E8', opacity: 0.85 }).setOrigin(0.5);

                this.tweens.add({ targets: playContainer, scaleX: 1.03, scaleY: 1.03, duration: 800, yoyo: true, repeat: -1 });
                playContainer.on('pointerdown', () => this.scene.start('GameScene'));
            }
        }

        // GameScene
        class GameScene extends Phaser.Scene {
            constructor() { super({ key: 'GameScene' }); }
            init() { this.score = 0; this.displayedScore = 0; this.movesLeft = 15; this.targetScore = 1000; this.selectedTile = null; this.isGameOver = false; }
            create() {
                const { width, height } = this.scale;
                this.add.image(width / 2, height / 2, 'orchard_bg').setDisplaySize(width, height);
                this.selectionFrame = this.add.image(-100, -100, 'tile_select').setDisplaySize(88, 88).setVisible(false).setDepth(10);
                this.createHUD(width);
                this.grid = new Grid(this, 6, 6, 175, 320, 90);
                this.grid.createBoard();
                this.input.on('gameobjectdown', this.onTileClicked, this);
            }
            createHUD(width) {
                const homeBtnContainer = this.add.container(65, 80).setDepth(20);
                const homeBg = this.add.graphics(); homeBg.fillStyle(0xFFFFFF, 0.14); homeBg.fillRoundedRect(-30, -30, 60, 60, 18);
                homeBg.lineStyle(1.5, 0xFFFFFF, 0.3); homeBg.strokeRoundedRect(-30, -30, 60, 60, 18); homeBtnContainer.add(homeBg);
                homeBtnContainer.add(this.add.image(0, 0, 'home_icon').setDisplaySize(30, 30));
                homeBtnContainer.setInteractive(new Phaser.Geom.Rectangle(-30, -30, 60, 60), Phaser.Geom.Rectangle.Contains);
                homeBtnContainer.on('pointerover', () => this.tweens.add({ targets: homeBtnContainer, scaleX: 1.1, scaleY: 1.1, duration: 150 }));
                homeBtnContainer.on('pointerout', () => this.tweens.add({ targets: homeBtnContainer, scaleX: 1.0, scaleY: 1.0, duration: 150 }));
                homeBtnContainer.on('pointerdown', () => this.scene.start('MenuScene'));

                // Expanded HUD Box (120px height for extra-large digits: 64px / 66px)
                const hudContainer = this.add.container(width / 2 + 30, 80);
                const bg = this.add.graphics(); bg.fillStyle(0x000000, 0.4); bg.fillRoundedRect(-300, -60, 600, 120, 24);
                bg.lineStyle(2, 0xFFFFFF, 0.2); bg.strokeRoundedRect(-300, -60, 600, 120, 24); hudContainer.add(bg);

                const scoreL = this.add.text(-200, -32, 'SCORE', { fontFamily: 'Poppins, sans-serif', fontSize: '20px', fontStyle: '700', color: '#FFF8ED' }).setOrigin(0.5); scoreL.setLetterSpacing(2); hudContainer.add(scoreL);
                this.scoreText = this.add.text(-200, 14, '0', { fontFamily: 'Baloo 2, sans-serif', fontSize: '64px', fontStyle: '800', color: '#FFF8ED' }).setOrigin(0.5); hudContainer.add(this.scoreText);

                const d1 = this.add.graphics(); d1.lineStyle(1.5, 0xFFFFFF, 0.2); d1.lineBetween(-100, -42, -100, 42); hudContainer.add(d1);

                const movesL = this.add.text(0, -32, 'MOVES LEFT', { fontFamily: 'Poppins, sans-serif', fontSize: '20px', fontStyle: '700', color: '#FF4D6D' }).setOrigin(0.5); movesL.setLetterSpacing(2); hudContainer.add(movesL);
                this.movesText = this.add.text(0, 14, '15', { fontFamily: 'Baloo 2, sans-serif', fontSize: '66px', fontStyle: '800', color: '#FF4D6D' }).setOrigin(0.5); hudContainer.add(this.movesText);

                const d2 = this.add.graphics(); d2.lineStyle(1.5, 0xFFFFFF, 0.2); d2.lineBetween(100, -42, 100, 42); hudContainer.add(d2);

                const goalL = this.add.text(200, -32, 'GOAL', { fontFamily: 'Poppins, sans-serif', fontSize: '20px', fontStyle: '700', color: '#FFC93C' }).setOrigin(0.5); goalL.setLetterSpacing(2); hudContainer.add(goalL);
                hudContainer.add(this.add.text(200, 14, '1000', { fontFamily: 'Baloo 2, sans-serif', fontSize: '64px', fontStyle: '800', color: '#FFC93C' }).setOrigin(0.5));

                const barWidth = 660, barX = width / 2, barY = 168;
                const track = this.add.graphics(); track.fillStyle(0x000000, 0.4); track.fillRoundedRect(barX - barWidth / 2, barY, barWidth, 14, 7);
                this.progressBarFill = this.add.graphics(); this.updateProgressBar(0);
            }
            updateProgressBar(ratio) {
                const clamped = Math.min(1.0, Math.max(0, ratio)), barWidth = 660, barX = this.scale.width / 2, barY = 168;
                this.progressBarFill.clear();
                if (clamped > 0) {
                    this.progressBarFill.fillStyle(0xFFC93C, 1);
                    this.progressBarFill.fillRoundedRect(barX - barWidth / 2, barY, Math.max(14, barWidth * clamped), 14, 7);
                }
            }
            onTileClicked(pointer, gameObject) {
                if (this.isGameOver || this.grid.isProcessing || !gameObject || typeof gameObject.row !== 'number') return;
                const clicked = gameObject;
                if (!this.selectedTile) { this.selectTile(clicked); return; }
                if (this.selectedTile === clicked) { this.clearSelection(); return; }
                if (this.grid.areAdjacent(this.selectedTile, clicked)) {
                    const tileA = this.selectedTile, tileB = clicked;
                    this.clearSelection();
                    this.grid.swapTiles(tileA, tileB, (isValid, scoreGained) => {
                        if (isValid) {
                            this.movesLeft--; this.updateMovesDisplay(); this.addScore(scoreGained); this.checkGameStatus();
                        }
                    });
                } else this.selectTile(clicked);
            }
            selectTile(tile) { this.selectedTile = tile; this.selectionFrame.setPosition(tile.x, tile.y).setVisible(true); }
            clearSelection() { this.selectedTile = null; this.selectionFrame.setVisible(false); }
            addScore(amount) {
                this.score += amount;
                this.tweens.add({
                    targets: this, displayedScore: this.score, duration: 350,
                    onUpdate: () => { const cur = Math.floor(this.displayedScore); this.scoreText.setText(cur.toString()); this.updateProgressBar(cur / this.targetScore); }
                });
            }
            updateMovesDisplay() {
                this.movesText.setText(this.movesLeft.toString());
                this.tweens.add({ targets: this.movesText, scaleX: 1.25, scaleY: 1.25, duration: 120, yoyo: true });
            }
            createMatchParticles(x, y) {
                for (let i = 0; i < 6; i++) {
                    const p = this.add.image(x, y, 'particle').setDisplaySize(18, 18).setDepth(20);
                    const angle = (Math.PI * 2 / 6) * i, dist = Phaser.Math.Between(30, 60);
                    this.tweens.add({ targets: p, x: x + Math.cos(angle) * dist, y: y + Math.sin(angle) * dist, alpha: 0, scaleX: 0.2, scaleY: 0.2, duration: 250, onComplete: () => p.destroy() });
                }
            }
            checkGameStatus() {
                if (this.score >= this.targetScore) {
                    this.isGameOver = true; this.time.delayedCall(300, () => this.scene.start('GameOverScene', { win: true, score: this.score }));
                } else if (this.movesLeft <= 0) {
                    this.isGameOver = true; this.time.delayedCall(300, () => this.scene.start('GameOverScene', { win: false, score: this.score }));
                }
            }
        }

        // GameOverScene
        class GameOverScene extends Phaser.Scene {
            constructor() { super({ key: 'GameOverScene' }); }
            init(data) { this.win = data.win || false; this.score = data.score || 0; }
            create() {
                const { width, height } = this.scale;
                this.add.image(width / 2, height / 2, 'orchard_bg').setDisplaySize(width, height);
                if (this.win) this.createConfetti(width, height);

                const card = this.add.container(width / 2, 410);
                const bg = this.add.graphics(); bg.fillStyle(0x1E1233, 0.82); bg.fillRoundedRect(-320, -230, 640, 490, 26);
                bg.lineStyle(2, this.win ? 0xFFC93C : 0xFF4D6D, 0.85); bg.strokeRoundedRect(-320, -230, 640, 490, 26); card.add(bg);

                if (this.win) card.add(this.add.image(0, -160, 'party_popper').setDisplaySize(92, 92));
                else card.add(this.add.image(0, -160, 'cherry').setDisplaySize(85, 85));

                // 70px YOU WIN! Title
                card.add(this.add.text(0, -78, this.win ? 'YOU WIN!' : 'OUT OF MOVES!', { fontFamily: 'Baloo 2, sans-serif', fontSize: '70px', fontStyle: '800', color: this.win ? '#FFC93C' : '#FF4D6D', stroke: '#1E1233', strokeThickness: 10 }).setOrigin(0.5));

                // Final Score Box
                const scoreBoxBg = this.add.graphics(); scoreBoxBg.fillStyle(0x0F031E, 0.85); scoreBoxBg.fillRoundedRect(-250, -20, 500, 136, 22);
                scoreBoxBg.lineStyle(1.5, 0xFFFFFF, 0.15); scoreBoxBg.strokeRoundedRect(-250, -20, 500, 136, 22); card.add(scoreBoxBg);

                const scoreL = this.add.text(0, 4, 'FINAL SCORE', { fontFamily: 'Poppins, sans-serif', fontSize: '20px', fontStyle: '700', color: '#FFF8ED' }).setOrigin(0.5); scoreL.setLetterSpacing(2); card.add(scoreL);
                card.add(this.add.text(0, 56, this.score.toString(), { fontFamily: 'Baloo 2, sans-serif', fontSize: '76px', fontStyle: '800', color: '#FFF8ED' }).setOrigin(0.5));

                // Subtext MOVED INSIDE THE CARD PANEL BELOW THE FINAL SCORE BOX (24px)
                card.add(this.add.text(0, 160, this.win ? 'Fruitopia champion — you hit 1,000 points!' : 'Close call! Try again to hit 1,000 points!', { fontFamily: 'Poppins, sans-serif', fontSize: '24px', fontStyle: '600', color: '#E0D8F0', align: 'center' }).setOrigin(0.5));

                // Clean Lime Green PLAY AGAIN Button (64px font size inside 110px box)
                const playContainer = this.add.container(width / 2, 780);
                const pBg = this.add.graphics(); pBg.fillStyle(0x8AC926, 1); pBg.fillRoundedRect(-330, -55, 660, 110, 28);
                pBg.lineStyle(3.5, 0xFFFFFF, 0.65); pBg.strokeRoundedRect(-330, -55, 660, 110, 28); playContainer.add(pBg);
                playContainer.add(this.add.text(0, 3, 'PLAY AGAIN', { fontFamily: 'Baloo 2, sans-serif', fontSize: '64px', fontStyle: '800', color: '#1E1233' }).setOrigin(0.5));
                playContainer.setInteractive(new Phaser.Geom.Rectangle(-330, -55, 660, 110), Phaser.Geom.Rectangle.Contains);
                this.tweens.add({ targets: playContainer, scaleX: 1.03, scaleY: 1.03, duration: 750, yoyo: true, repeat: -1 });
                playContainer.on('pointerdown', () => this.scene.start('GameScene'));

                const homeBtnContainer = this.add.container(width / 2, 895);
                const hBg = this.add.graphics(); hBg.fillStyle(0xFFFFFF, 0.08); hBg.fillRoundedRect(-310, -32, 620, 64, 20);
                hBg.lineStyle(1.5, 0xFFFFFF, 0.28); hBg.strokeRoundedRect(-310, -32, 620, 64, 20); homeBtnContainer.add(hBg);
                homeBtnContainer.add(this.add.image(-90, 0, 'home_icon').setDisplaySize(28, 28));
                homeBtnContainer.add(this.add.text(10, 0, 'Home Screen', { fontFamily: 'Poppins, sans-serif', fontSize: '26px', fontStyle: '600', color: '#FFF8ED' }).setOrigin(0.5));
                homeBtnContainer.setInteractive(new Phaser.Geom.Rectangle(-310, -32, 620, 64), Phaser.Geom.Rectangle.Contains);
                homeBtnContainer.on('pointerover', () => this.tweens.add({ targets: homeBtnContainer, scaleX: 1.03, scaleY: 1.03, duration: 150 }));
                homeBtnContainer.on('pointerout', () => this.tweens.add({ targets: homeBtnContainer, scaleX: 1.0, scaleY: 1.0, duration: 150 }));
                homeBtnContainer.on('pointerdown', () => this.scene.start('MenuScene'));
            }
            createConfetti(width, height) {
                const colors = [0xFFC93C, 0xFF6B35, 0xFF4D6D, 0x8AC926, 0xFFF8ED];
                for (let i = 0; i < 35; i++) {
                    const startX = Phaser.Math.Between(40, width - 40), startY = Phaser.Math.Between(-100, -20);
                    const confettiColor = Phaser.Utils.Array.GetRandom(colors);
                    const rectW = Phaser.Math.Between(10, 16), rectH = Phaser.Math.Between(14, 24);
                    const confetti = this.add.graphics(); confetti.fillStyle(confettiColor, 0.9); confetti.fillRoundedRect(-rectW / 2, -rectH / 2, rectW, rectH, 3);
                    confetti.setPosition(startX, startY); confetti.setAngle(Phaser.Math.Between(0, 360)); confetti.setDepth(1);
                    this.tweens.add({ targets: confetti, y: height + 50, x: startX + Phaser.Math.Between(-60, 60), angle: confetti.angle + Phaser.Math.Between(360, 720), duration: Phaser.Math.Between(2200, 3800), delay: Phaser.Math.Between(0, 1500), repeat: -1, ease: 'Linear' });
                }
            }
        }

        // Launch Config
        const config = {
            type: Phaser.AUTO,
            width: 800,
            height: 1000,
            parent: 'game-container',
            backgroundColor: '#1E1233',
            scale: {
                mode: Phaser.Scale.FIT,
                autoCenter: Phaser.Scale.CENTER_BOTH,
                width: 800,
                height: 1000,
                expandParent: true
            },
            scene: [BootScene, MenuScene, GameScene, GameOverScene]
        };

        window.addEventListener('load', () => {
            if (window.document && window.document.fonts && window.document.fonts.ready) {
                window.document.fonts.ready.then(() => { window.game = new Phaser.Game(config); });
            } else {
                window.game = new Phaser.Game(config);
            }
        });
    </script>
</body>
</html>`;

fs.writeFileSync('applovin_playable.html', gameHtml, 'utf8');
console.log('AppLovin standalone playable HTML build created successfully!');
