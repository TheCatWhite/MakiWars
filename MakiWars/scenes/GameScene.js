import { Scene, manager } from '@tialops/maki'
import TsingyScene from './TsingyScene.js'

export default class GameScene extends Scene {
    constructor() {
        super('GameScene')
    }

    preload() {
        super.preload()
        this._makiPlayers = []
        // Koto, our hero from the emerald forests
        this.koto = this.maki.player('koto') 
        manager.map(this, 'default_map')
        manager.preload(this)
    }

    create() {
        super.create()
        manager.create(this)

        // Starting point: The Edge of the Forest
        this.koto.sprite.setPosition(400, 400)
        this.physics.add.collider(this.koto.sprite, manager.getWallGroup(this, 'default_map'))

        // Narrative Overlay
        this.add.text(20, 20, "Koto's Quest: The Seed of Life", { fontSize: '24px', fill: '#50C878', fontFamily: 'Georgia' })
        this.add.text(20, 50, "Adventure awaits... Find the Graine de Vie.", { fontSize: '16px', fill: '#CC7722' })

        // Attack Mechanic (Step 1)
        this.input.keyboard.on('keydown-SPACE', () => {
            this.attack()
        })

        // Scene Transition to The Tsingy (Step 2)
        if (!this.scene.get('TsingyScene')) {
            this.scene.add('TsingyScene', TsingyScene, false)
        }

        this.input.keyboard.on('keydown-T', () => {
            console.log("Entering the Tsingy...")
            this.scene.stop('GameScene')
            this.scene.start('TsingyScene')
        })
    }

    update() {
        this.maki.move(this.koto)
    }

    attack() {
        console.log("Koto attacks with his Valiha-strum wave!")
        // Animation placeholder
        this.koto.sprite.setTint(0xff0000)
        this.time.delayedCall(200, () => {
            this.koto.sprite.clearTint()
        })
        
        // Detection of nearby enemies would go here
    }
}
