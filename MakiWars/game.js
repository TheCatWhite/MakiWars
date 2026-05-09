import Phaser from 'phaser'
import MenuScene from './scenes/MenuScene.js'
import StoryScene from './scenes/StoryScene.js'
import QuizScene from './scenes/QuizScene.js'
import GameScene from './scenes/GameScene.js'
import TsingyScene from './scenes/TsingyScene.js'
import BaobabScene from './scenes/BaobabScene.js'
import BossScene from './scenes/BossScene.js'

new Phaser.Game({
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1a1a2e',
    physics: {
        default: 'arcade',
        arcade: { debug: false }
    },
    scene: [MenuScene, StoryScene, QuizScene, GameScene, TsingyScene, BaobabScene, BossScene]
})
