import { Scene, manager } from '@tialops/maki'
import Phaser from 'phaser'
import {
  createCommonTextures,
  createGuideButton,
  createHud,
  drawTsingyMap,
  keepKotoTexture,
  showGameOver,
  styleKoto,
  updateHearts
} from './visuals.js'

export default class TsingyScene extends Scene {
  constructor() {
    super('TsingyScene')
  }

  preload() {
    super.preload()
    this._makiPlayers = []
    this.koto = this.maki.player('koto')
    manager.map(this, 'tsingy_zone') // Needs to be created in tilemap editor
    manager.preload(this)
    
    console.log('TsingyScene Preload: Climbing the first peak...')
  }

  create() {
    super.create()
    manager.create(this)

    createCommonTextures(this)
    drawTsingyMap(this)
    this.cameras.main.setBackgroundColor('#2f3a38')
    styleKoto(this.koto.sprite)
    this.koto.sprite.setPosition(92, 530)
    this.physics.add.collider(this.koto.sprite, manager.getWallGroup(this, 'tsingy_zone'))
    this.kotoHealth = 3
    this.chameleonsDefeated = 0
    this.zoneComplete = false
    this.summitUnlocked = false

    this.hearts = createHud(
      this,
      'Zone 1 : Le Pic des Tsingy',
      'Objectif : grimpe le pic, bats les 2 cameleons avec ESPACE, puis rejoins le sommet.',
      this.kotoHealth
    )
    this.statusText = this.add.text(20, 86, "Cameleons: 0/2 | Sommet ferme", { fontSize: '15px', fill: '#50c878' }).setDepth(9)
    createGuideButton(this, [
      'Fleches : deplacer Koto sur le pic.',
      'ESPACE : attaquer avec le baton.',
      'Objectif : battre les 2 cameleons, puis monter vers le sommet.'
    ])

    this.input.keyboard.on('keydown-SPACE', () => {
      this.attack()
    })

    // Add Chameleon Enemies (Static for now as per Step 2)
    this.chameleons = this.physics.add.staticGroup()
    this.spawnChameleon(330, 405)
    this.spawnChameleon(570, 275)

    this.physics.add.collider(this.koto.sprite, this.chameleons, this.handleEnemyCollision, null, this)
  }

  update() {
    this.maki.move(this.koto)
    keepKotoTexture(this.koto.sprite)
    this.checkSummit()
  }

  jump() {
    // Kept for compatibility, but climbing is now handled by normal movement.
  }

  spawnChameleon(x, y) {
    const cham = this.chameleons.create(x, y, 'chameleon') // Placeholder if sprite missing
    if (!cham.texture.key || cham.texture.key === '__MISSING') {
        cham.setTexture('cham_placeholder')
    }
    cham.setSize(50, 26)
    cham.setDepth(3)
    cham.refreshBody()
  }

  handleEnemyCollision(player, enemy) {
    if (this.zoneComplete) return
    this.kotoHealth--
    updateHearts(this.hearts, this.kotoHealth)
    this.updateStatus()
    player.x -= player.x < enemy.x ? 28 : -28
    player.setTint(0xff5555)
    this.time.delayedCall(160, () => player.clearTint())

    if (this.kotoHealth <= 0) {
      this.zoneComplete = true
      showGameOver(this, "Koto glisse du sentier...")
    }
  }

  attack() {
    if (this.zoneComplete) return
    this.koto.sprite.setTint(0xcc7722)
    this.time.delayedCall(120, () => this.koto.sprite.clearTint())

    const target = this.chameleons.getChildren().find(cham => {
      return Phaser.Math.Distance.Between(this.koto.sprite.x, this.koto.sprite.y, cham.x, cham.y) <= 80
    })

    if (!target) return

    target.destroy()
    this.chameleonsDefeated++
    this.summitUnlocked = this.chameleonsDefeated >= 2
    this.updateStatus()
  }

  updateStatus() {
    const summit = this.summitUnlocked ? 'Sommet ouvert' : 'Sommet ferme'
    this.statusText.setText(`Cameleons: ${this.chameleonsDefeated}/2 | ${summit}`)
  }

  checkSummit() {
    if (!this.summitUnlocked || this.zoneComplete) return
    const reachedSummit = this.koto.sprite.x > 590 && this.koto.sprite.y < 175
    if (reachedSummit) {
      this.completeZone()
    }
  }

  completeZone() {
    this.zoneComplete = true
    this.add.text(190, 300, "Koto atteint le sommet du pic !", { fontSize: '30px', fill: '#50c878' })
    this.add.text(220, 340, "Au loin, il apercoit l Allee des Baobabs...", { fontSize: '18px', fill: '#f4ead2' })
    this.time.delayedCall(1800, () => {
      this.scene.start('QuizScene', {
        questionIndex: 1,
        nextScene: 'BaobabScene'
      })
    })
  }
}
