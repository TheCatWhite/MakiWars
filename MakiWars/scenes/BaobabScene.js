import { Scene, manager } from '@tialops/maki'
import Phaser from 'phaser'
import {
  createCommonTextures,
  createGuideButton,
  createHud,
  drawBaobabMap,
  keepKotoTexture,
  showGameOver,
  styleKoto,
  updateHearts
} from './visuals.js'

export default class BaobabScene extends Scene {
  constructor() {
    super('BaobabScene')
  }

  preload() {
    super.preload()
    this._makiPlayers = []
    this.koto = this.maki.player('koto')
    manager.map(this, 'baobab_zone')
    manager.preload(this)
    console.log('BaobabScene Preload: Protecting the Sacred Tree...')
  }

  create() {
    super.create()
    manager.create(this)

    createCommonTextures(this)
    drawBaobabMap(this)
    this.cameras.main.setBackgroundColor('#244527')
    styleKoto(this.koto.sprite)
    this.koto.sprite.setPosition(400, 500)
    this.physics.add.collider(this.koto.sprite, manager.getWallGroup(this, 'baobab_zone'))
    this.kotoHealth = 5
    this.totalFossas = 5
    this.defeatedFossas = 0
    this.resolved = false
    
    // The Sacred Baobab (Step 3)
    this.baobab = this.physics.add.staticSprite(400, 300, 'baobab')
    this.baobabHealth = 100
    
    if (!this.baobab.texture.key || this.baobab.texture.key === '__MISSING') {
        this.baobab.setTexture('baobab_placeholder')
    }
    this.baobab.setDepth(2)
    this.baobab.refreshBody()

    this.hearts = createHud(
      this,
      'Zone 2 : L Allee des Baobabs',
      'Objectif : protege le Baobab. Intercepte les Fossas et attaque avec ESPACE.',
      this.kotoHealth
    )
    this.healthText = this.add.text(20, 86, this.getStatus(), { fontSize: '15px', fill: '#50c878' }).setDepth(9)
    createGuideButton(this, [
      'Fleches : deplacer Koto autour du Baobab.',
      'ESPACE : attaquer les Fossas proches.',
      'Objectif : empecher les Fossas de detruire l Arbre sacre.'
    ])

    // Fossas (Enemies)
    this.fossas = this.physics.add.group()
    this.time.addEvent({
        delay: 1400,
        callback: this.spawnFossa,
        callbackScope: this,
        repeat: this.totalFossas - 1
    })

    this.input.keyboard.on('keydown-SPACE', () => this.attack())
    this.physics.add.collider(this.koto.sprite, this.fossas, this.handlePlayerFossaCollision, null, this)
    this.physics.add.overlap(this.fossas, this.baobab, this.handleFossaBaobabCollision, null, this)
  }

  update() {
    if (this.resolved) return
    this.maki.move(this.koto)
    keepKotoTexture(this.koto.sprite)
    
    // Fossas move towards Baobab
    this.fossas.getChildren().forEach(fossa => {
        this.physics.moveToObject(fossa, this.baobab, 50)
    })
  }

  spawnFossa() {
    if (this.resolved) return
    const spawnPoints = [
      { x: 80, y: 90 },
      { x: 720, y: 90 },
      { x: 88, y: 505 },
      { x: 720, y: 505 },
      { x: 400, y: 70 }
    ]
    const point = spawnPoints[this.defeatedFossas + this.fossas.getChildren().length] ?? Phaser.Utils.Array.GetRandom(spawnPoints)
    const x = point.x + Phaser.Math.Between(-18, 18)
    const y = point.y + Phaser.Math.Between(-18, 18)
    const fossa = this.fossas.create(x, y, 'fossa')
    
    if (!fossa.texture.key || fossa.texture.key === '__MISSING') {
        fossa.setTexture('fossa_placeholder')
    }
    fossa.setSize(52, 28)
    fossa.setDepth(3)
    fossa.setData('lastTreeHit', 0)
    fossa.setData('lastPlayerHit', 0)
  }

  handlePlayerFossaCollision(player, fossa) {
    if (this.resolved) return
    const now = this.time.now
    if (now - fossa.getData('lastPlayerHit') < 900) return

    fossa.setData('lastPlayerHit', now)
    this.kotoHealth--
    updateHearts(this.hearts, this.kotoHealth)
    this.healthText.setText(this.getStatus())
    player.setTint(0xff5555)
    this.time.delayedCall(160, () => player.clearTint())

    if (this.kotoHealth <= 0) {
        this.gameOver("Koto est submerge par les Fossas...")
    }
  }

  handleFossaBaobabCollision(fossa, baobab) {
    if (this.resolved) return
    const now = this.time.now
    if (now - fossa.getData('lastTreeHit') < 700) return

    fossa.setData('lastTreeHit', now)
    this.baobabHealth -= 8
    this.healthText.setText(this.getStatus())
    fossa.setTint(0xffaa00)
    this.time.delayedCall(120, () => fossa.clearTint())
    
    if (this.baobabHealth <= 0) {
        this.gameOver("L Arbre sacre a perdu sa lumiere...")
    }
  }

  attack() {
    if (this.resolved) return
    this.koto.sprite.setTint(0xcc7722)
    this.time.delayedCall(120, () => this.koto.sprite.clearTint())

    const target = this.fossas.getChildren().find(fossa => {
      return Phaser.Math.Distance.Between(this.koto.sprite.x, this.koto.sprite.y, fossa.x, fossa.y) <= 82
    })

    if (!target) return

    target.destroy()
    this.defeatedFossas++
    this.healthText.setText(this.getStatus())

    if (this.defeatedFossas >= this.totalFossas) {
        this.victory()
    }
  }

  victory() {
    if (this.resolved) return
    this.resolved = true
    this.fossas.clear(true, true)
    this.add.text(230, 300, "Le Baobab sacre est sauve !", { fontSize: '32px', fill: '#50c878' })
    this.add.text(244, 348, "La piste mene maintenant au Pic Boby.", { fontSize: '18px', fill: '#fff' })
    this.time.delayedCall(1900, () => {
        this.scene.start('QuizScene', {
            questionIndex: 2,
            nextScene: 'BossScene'
        })
    })
  }

  gameOver(message) {
    if (this.resolved) return
    this.resolved = true
    showGameOver(this, message)
  }

  getStatus() {
    return `Baobab: ${Math.max(0, this.baobabHealth)}% | Fossas: ${this.defeatedFossas}/${this.totalFossas}`
  }
}
