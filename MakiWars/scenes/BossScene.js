import { Scene, manager } from '@tialops/maki'
import Phaser from 'phaser'
import {
  createCommonTextures,
  createGuideButton,
  createHud,
  drawBossMap,
  keepKotoTexture,
  showGameOver,
  styleKoto,
  updateHearts
} from './visuals.js'

export default class BossScene extends Scene {
  constructor() {
    super('BossScene')
  }

  preload() {
    super.preload()
    this._makiPlayers = []
    this.koto = this.maki.player('koto')
    manager.map(this, 'pic_boby')
    manager.preload(this)
    console.log('BossScene Preload: Facing the Chef Fossa...')
  }

  create() {
    super.create()
    manager.create(this)

    createCommonTextures(this)
    drawBossMap(this)
    this.cameras.main.setBackgroundColor('#334047')
    styleKoto(this.koto.sprite)
    this.koto.sprite.setPosition(100, 300)
    this.physics.add.collider(this.koto.sprite, manager.getWallGroup(this, 'pic_boby'))
    this.kotoHealth = 5
    this.bossHealth = 5
    this.bossCharging = false
    this.bossVulnerable = false
    this.resolved = false
    this.lastBossTouch = 0
    
    // The Boss: Chef Fossa (Step 4)
    this.boss = this.physics.add.sprite(600, 300, 'chef_fossa')
    this.boss.setScale(2) // Bigger boss
    
    if (!this.boss.texture.key || this.boss.texture.key === '__MISSING') {
        this.boss.setTexture('boss_placeholder')
    }
    this.boss.setSize(66, 36)
    this.boss.setDepth(3)
    this.boss.setCollideWorldBounds(true)

    // Boss Charge Timer
    this.time.addEvent({
        delay: 5000,
        callback: this.bossCharge,
        callbackScope: this,
        loop: true
    })

    this.input.keyboard.on('keydown-SPACE', () => this.attack())
    this.physics.add.collider(this.koto.sprite, this.boss, this.handleBossCollision, null, this)

    this.hearts = createHud(
      this,
      'Zone 3 : Le Pic Boby',
      'Objectif : approche le Chef Fossa et frappe avec ESPACE. Chaque coup enleve une vie.',
      this.kotoHealth
    )
    this.statusText = this.add.text(20, 86, this.getStatus(), { fontSize: '15px', fill: '#50c878' }).setDepth(9)
    createGuideButton(this, [
      'Fleches : esquiver les charges du Chef Fossa.',
      'ESPACE : attaquer quand Koto est assez proche.',
      'Objectif : retirer 5 vies au boss, puis ramasser la Graine de Vie.'
    ])
  }

  update() {
    if (this.resolved) return
    this.maki.move(this.koto)
    keepKotoTexture(this.koto.sprite)
  }

  bossCharge() {
    if (this.resolved || !this.boss?.active) return
    this.bossCharging = true
    this.bossVulnerable = false
    this.boss.clearTint()
    this.physics.moveToObject(this.boss, this.koto.sprite, 300)
    this.time.delayedCall(1000, () => {
        if (!this.boss?.active) return
        this.boss.body.setVelocity(0, 0)
        this.bossCharging = false
        this.bossVulnerable = true
        this.boss.setTint(0xffaa00)
        this.time.delayedCall(1500, () => {
          if (!this.boss?.active) return
          this.bossVulnerable = false
          this.boss.clearTint()
        })
    })
  }

  handleBossCollision(player, boss) {
    if (this.resolved) return
    if (this.time.now - this.lastBossTouch < 900) return
    this.lastBossTouch = this.time.now

    this.kotoHealth--
    updateHearts(this.hearts, this.kotoHealth)
    this.statusText.setText(this.getStatus())
    player.setTint(0xff5555)
    this.time.delayedCall(160, () => player.clearTint())

    if (this.kotoHealth <= 0) {
      this.gameOver()
    }
  }

  attack() {
    if (this.resolved || !this.boss?.active) return

    this.koto.sprite.setTint(0xcc7722)
    this.time.delayedCall(120, () => this.koto.sprite.clearTint())

    const inRange = Phaser.Math.Distance.Between(
      this.koto.sprite.x,
      this.koto.sprite.y,
      this.boss.x,
      this.boss.y
    ) <= 115

    if (!inRange) return

    this.bossHealth--
    this.boss.setTint(0xff0000)
    this.statusText.setText(this.getStatus())
    this.time.delayedCall(120, () => {
      if (this.boss?.active) this.boss.clearTint()
    })

    if (this.bossHealth <= 0) {
        this.bossDefeated()
    }
  }

  bossDefeated() {
    if (this.resolved) return
    const bx = this.boss.x
    const by = this.boss.y
    this.boss.destroy()
    this.bossVulnerable = false
    
    // Spawn Graine de Vie (Seed of Life)
    this.seed = this.physics.add.sprite(bx, by, 'seed')
    if (!this.seed.texture.key || this.seed.texture.key === '__MISSING') {
        this.seed.setTexture('seed_placeholder')
    }
    this.seed.setDepth(3)
    this.tweens.add({
      targets: this.seed,
      scale: 1.25,
      duration: 500,
      yoyo: true,
      repeat: -1
    })

    this.physics.add.overlap(this.koto.sprite, this.seed, this.collectSeed, null, this)
    this.add.text(265, 250, "La Graine de Vie apparait !", { fontSize: '24px', fill: '#ffff00' })
  }

  collectSeed() {
    if (this.resolved) return
    this.seed.destroy()
    this.victory()
  }

  victory() {
    this.resolved = true
    this.add.rectangle(400, 300, 800, 600, 0x163b2f, 0.86).setDepth(4)
    this.add.text(142, 220, "MADAGASCAR EST SAUVEE !", {
      fontSize: '42px',
      fill: '#50c878',
      fontFamily: 'Georgia',
      fontStyle: 'bold'
    }).setDepth(5)
    this.add.text(165, 300, "Koto rapporte la Graine de Vie aux Baobabs sacres.", {
      fontSize: '22px',
      fill: '#f4ead2',
      fontFamily: 'Georgia'
    }).setDepth(5)
    this.add.text(190, 340, "Les forets se reveillent, et l hiver des Fossa-Garous se brise.", {
      fontSize: '18px',
      fill: '#cc7722',
      fontFamily: 'Georgia'
    }).setDepth(5)

    const replayBtn = this.add.text(320, 430, 'REJOUER', {
      fontSize: '28px',
      fill: '#ffffff',
      backgroundColor: '#cc7722',
      padding: { x: 24, y: 12 },
      fontFamily: 'Georgia'
    }).setInteractive().setDepth(5)

    replayBtn.on('pointerdown', () => {
      this.scene.start('MenuScene')
    })
  }

  gameOver() {
    this.resolved = true
    showGameOver(this, "Le Chef Fossa repousse Koto au pied du Pic Boby...")
  }

  getStatus() {
    return `Chef Fossa: ${Math.max(0, this.bossHealth)}/5`
  }
}
