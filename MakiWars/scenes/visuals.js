export function createCommonTextures(scene) {
  createKoto(scene)
  createChameleon(scene)
  createFossa(scene)
  createBoss(scene)
  createBaobab(scene)
  createSmallBaobab(scene)
  createForestTree(scene)
  createSeed(scene)
  createHeart(scene)
  createTsingyRock(scene)
  createTrailPebble(scene)
}

export function styleKoto(sprite) {
  sprite.setTexture('koto_token')
  sprite.setSize(28, 34)
  sprite.setOffset(10, 16)
  sprite.setDepth(3)
}

export function keepKotoTexture(sprite) {
  if (sprite.texture.key !== 'koto_token') {
    sprite.setTexture('koto_token')
  }
}

export function createHud(scene, title, subtitle, maxHearts) {
  scene.add.rectangle(400, 56, 780, 100, 0x102820, 0.72).setDepth(8)
  scene.add.rectangle(400, 56, 780, 100, 0x000000, 0).setStrokeStyle(2, 0xcc7722).setDepth(8)
  scene.add.text(20, 14, title, { fontSize: '22px', fill: '#f4ead2', fontFamily: 'Georgia' }).setDepth(9)
  scene.add.text(20, 43, subtitle, { fontSize: '13px', fill: '#d8d8d2', fontFamily: 'Georgia' }).setDepth(9)

  scene.add.text(620, 18, 'Koto', { fontSize: '14px', fill: '#f4ead2', fontFamily: 'Georgia' }).setDepth(9)
  const hearts = []
  for (let i = 0; i < maxHearts; i++) {
    hearts.push(scene.add.image(624 + i * 30, 52, 'heart_full').setDepth(9))
  }
  return hearts
}

export function createGuideButton(scene, lines) {
  const guideButton = scene.add.text(704, 82, 'GUIDE', {
    fontSize: '14px',
    fill: '#ffffff',
    backgroundColor: '#cc7722',
    padding: { x: 12, y: 7 },
    fontFamily: 'Georgia'
  }).setInteractive().setDepth(10)

  let panel = null
  guideButton.on('pointerdown', () => {
    if (panel) {
      panel.destroy(true)
      panel = null
      return
    }

    panel = scene.add.container(400, 315).setDepth(30)
    panel.add(scene.add.rectangle(0, 0, 600, 250, 0x102820, 0.94))
    panel.add(scene.add.rectangle(0, 0, 570, 220, 0x000000, 0).setStrokeStyle(2, 0xcc7722))
    panel.add(scene.add.text(-250, -92, 'Guide', {
      fontSize: '28px',
      fill: '#cc7722',
      fontFamily: 'Georgia',
      fontStyle: 'bold'
    }))
    panel.add(scene.add.text(-250, -42, lines.join('\n'), {
      fontSize: '19px',
      fill: '#f4ead2',
      fontFamily: 'Georgia',
      lineSpacing: 10,
      wordWrap: { width: 500 }
    }))
    panel.add(scene.add.text(-250, 88, 'Clique GUIDE pour fermer.', {
      fontSize: '15px',
      fill: '#50c878',
      fontFamily: 'Georgia'
    }))
  })

  return guideButton
}

export function updateHearts(hearts, health) {
  hearts.forEach((heart, index) => {
    heart.setTexture(index < health ? 'heart_full' : 'heart_empty')
  })
}

export function showGameOver(scene, message) {
  scene.physics.pause()
  scene.add.rectangle(400, 300, 800, 600, 0x102820, 0.82).setDepth(20)
  scene.add.text(155, 230, message, {
    fontSize: '28px',
    fill: '#ff7777',
    fontFamily: 'Georgia',
    wordWrap: { width: 520 },
    align: 'center'
  }).setDepth(21)

  const button = scene.add.text(320, 340, 'REJOUER', {
    fontSize: '28px',
    fill: '#ffffff',
    backgroundColor: '#cc7722',
    padding: { x: 24, y: 12 },
    fontFamily: 'Georgia'
  }).setInteractive().setDepth(21)

  button.on('pointerdown', () => {
    scene.physics.resume()
    scene.scene.restart()
  })
}

export function drawTsingyMap(scene) {
  scene.add.rectangle(400, 300, 800, 600, 0x203a44).setDepth(-5)
  scene.add.rectangle(400, 520, 800, 160, 0x244527).setDepth(-4)
  drawForestEdge(scene, 520)

  const far = scene.add.graphics()
  far.fillStyle(0x4f5857, 0.55)
  far.fillTriangle(40, 520, 245, 150, 420, 520)
  far.fillTriangle(360, 520, 570, 120, 780, 520)
  far.fillStyle(0xc7c7c7, 0.65)
  far.fillTriangle(210, 212, 245, 150, 285, 222)
  far.fillTriangle(532, 194, 570, 120, 612, 196)
  far.setDepth(-4)

  const mountain = scene.add.graphics()
  mountain.fillStyle(0x6d6f68, 1)
  mountain.fillTriangle(70, 585, 410, 78, 730, 585)
  mountain.fillStyle(0x8a8d86, 1)
  mountain.fillTriangle(215, 585, 410, 78, 730, 585)
  mountain.fillStyle(0xd8d8d2, 1)
  mountain.fillTriangle(358, 156, 410, 78, 462, 158)
  mountain.fillStyle(0x565a55, 0.45)
  mountain.fillTriangle(412, 160, 510, 585, 730, 585)
  mountain.setDepth(-3)

  scene.add.circle(656, 132, 42, 0x50c878, 0.1).setDepth(-1)
}

export function drawBaobabMap(scene) {
  scene.add.rectangle(400, 300, 800, 600, 0x244527).setDepth(-3)
  drawForestEdge(scene, 522)
  scene.add.circle(400, 300, 190, 0x50c878, 0.08).setDepth(-2)
  scene.add.circle(400, 300, 118, 0xcc7722, 0.08).setDepth(-2)
  ;[
    [92, 105, 0.72],
    [705, 120, 0.72],
    [110, 455, 0.58],
    [685, 470, 0.58],
    [250, 125, 0.48],
    [560, 125, 0.48]
  ].forEach(([x, y, scale]) => {
    scene.add.image(x, y, 'baobab_small').setScale(scale).setAlpha(0.72).setDepth(-1)
  })

  for (let i = 0; i < 18; i++) {
    const x = 90 + (i % 6) * 125
    const y = 125 + Math.floor(i / 6) * 140
    scene.add.image(x, y, 'trail_pebble').setAlpha(0.28).setScale(0.55).setDepth(-1)
  }

  addRockRow(scene, 118, 142, 3)
  addRockRow(scene, 600, 422, 3)
  addRockRow(scene, 116, 422, 3)
  addRockRow(scene, 608, 142, 3)
  scene.add.text(330, 515, 'Protege le centre', { fontSize: '14px', fill: '#f4ead2' })
}

export function drawBossMap(scene) {
  scene.add.rectangle(400, 300, 800, 600, 0x334047).setDepth(-3)
  drawForestEdge(scene, 532)
  scene.add.rectangle(400, 300, 640, 390, 0x808080, 0.12).setDepth(-2)
  scene.add.rectangle(400, 300, 580, 100, 0xcc7722, 0.08).setDepth(-2)

  addRockRow(scene, 330, 122, 5)
  addRockRow(scene, 330, 454, 5)
  addRockRow(scene, 132, 118, 3)
  addRockRow(scene, 594, 454, 3)
  scene.add.text(102, 328, 'Koto', { fontSize: '13px', fill: '#f4ead2' })
  scene.add.text(600, 242, 'Chef Fossa', { fontSize: '13px', fill: '#f05a5a' })
}

function drawForestEdge(scene, y) {
  for (let x = 28; x <= 790; x += 58) {
    const key = x % 116 === 28 ? 'baobab_small' : 'forest_tree'
    const scale = key === 'baobab_small' ? 0.42 : 0.55
    scene.add.image(x, y + (x % 3) * 6, key).setScale(scale).setAlpha(0.55).setDepth(-2)
  }
}

function addRockRow(scene, x, y, count) {
  for (let i = 0; i < count; i++) {
    scene.add.image(x + i * 30, y, 'tsingy_rock').setDepth(1)
  }
}

function drawTrailSegment(scene, x, y, w, h) {
  scene.add.rectangle(x, y, w, h, 0xcc7722, 0.22).setDepth(-1).setAngle(-8)
  scene.add.rectangle(x, y + 8, w * 0.82, h * 0.38, 0xf4ead2, 0.12).setDepth(-1).setAngle(-8)
}

function drawClimbingPath(scene, points) {
  const g = scene.add.graphics()
  g.lineStyle(34, 0xcc7722, 0.55)
  g.beginPath()
  g.moveTo(points[0][0], points[0][1])
  points.slice(1).forEach(([x, y]) => g.lineTo(x, y))
  g.strokePath()
  g.lineStyle(13, 0xf4ead2, 0.22)
  g.beginPath()
  g.moveTo(points[0][0], points[0][1] + 2)
  points.slice(1).forEach(([x, y]) => g.lineTo(x, y + 2))
  g.strokePath()
  g.setDepth(-1)
}

function drawCliffLedge(scene, x, y, w) {
  scene.add.rectangle(x, y, w, 20, 0x5b5e59, 0.72).setDepth(1)
  scene.add.rectangle(x, y - 8, w, 5, 0xc7c7c7, 0.6).setDepth(1)
}

function createKoto(scene) {
  if (scene.textures.exists('koto_token')) return

  const g = scene.add.graphics()
  g.fillStyle(0x171717, 1)
  g.fillCircle(13, 44, 7)
  g.fillCircle(19, 42, 7)
  g.fillCircle(25, 40, 7)
  g.fillCircle(31, 38, 7)
  g.fillStyle(0xf4ead2, 1)
  g.fillCircle(16, 44, 4)
  g.fillCircle(28, 40, 4)
  g.fillStyle(0x9aa0a0, 1)
  g.fillRoundedRect(18, 20, 24, 28, 11)
  g.fillStyle(0xf4ead2, 1)
  g.fillCircle(31, 16, 15)
  g.fillStyle(0x1d1d1d, 1)
  g.fillCircle(22, 11, 5)
  g.fillCircle(40, 11, 5)
  g.fillCircle(25, 16, 2)
  g.fillCircle(37, 16, 2)
  g.fillStyle(0xcc7722, 1)
  g.fillRoundedRect(41, 26, 5, 26, 2)
  g.generateTexture('koto_token', 56, 58)
  g.destroy()
}

function createChameleon(scene) {
  if (scene.textures.exists('cham_placeholder')) return

  const g = scene.add.graphics()
  g.fillStyle(0x2d7a45, 1)
  g.fillRoundedRect(14, 22, 54, 24, 12)
  g.fillStyle(0x3fa65b, 1)
  g.fillCircle(64, 26, 15)
  g.fillStyle(0x7fc96f, 1)
  g.fillTriangle(18, 22, 25, 10, 32, 22)
  g.fillTriangle(30, 22, 38, 8, 46, 22)
  g.fillTriangle(43, 22, 52, 11, 60, 23)
  g.lineStyle(5, 0x2d7a45, 1)
  g.strokeCircle(12, 34, 11)
  g.lineStyle(2, 0xf4ead2, 0.65)
  g.lineBetween(24, 32, 58, 32)
  g.lineBetween(28, 38, 54, 38)
  g.fillStyle(0xf4ead2, 1)
  g.fillCircle(68, 20, 5)
  g.fillStyle(0x1d1d1d, 1)
  g.fillCircle(69, 20, 2)
  g.lineStyle(3, 0x2d7a45, 1)
  g.lineBetween(66, 31, 88, 34)
  g.fillStyle(0xcc7722, 1)
  g.fillRect(28, 44, 5, 9)
  g.fillRect(52, 44, 5, 9)
  g.generateTexture('cham_placeholder', 92, 58)
  g.destroy()
}

function createFossa(scene) {
  if (scene.textures.exists('fossa_placeholder')) return

  const g = scene.add.graphics()
  g.fillStyle(0x6f5546, 1)
  g.fillRoundedRect(18, 22, 58, 28, 12)
  g.fillCircle(73, 27, 16)
  g.fillStyle(0x3a2d28, 1)
  g.fillTriangle(62, 14, 70, 0, 76, 17)
  g.fillTriangle(78, 15, 92, 3, 88, 24)
  g.fillRoundedRect(82, 27, 24, 12, 6)
  g.fillStyle(0xf4ead2, 1)
  g.fillCircle(78, 24, 4)
  g.fillStyle(0x1d1d1d, 1)
  g.fillCircle(79, 24, 2)
  g.fillCircle(102, 32, 3)
  g.lineStyle(6, 0x5b4438, 1)
  g.lineBetween(19, 30, 4, 18)
  g.fillStyle(0x3a2d28, 1)
  g.fillRect(30, 47, 7, 13)
  g.fillRect(58, 47, 7, 13)
  g.fillStyle(0xcc7722, 1)
  g.fillRect(29, 58, 10, 4)
  g.fillRect(57, 58, 10, 4)
  g.generateTexture('fossa_placeholder', 112, 66)
  g.destroy()
}

function createBoss(scene) {
  if (scene.textures.exists('boss_placeholder')) return

  const g = scene.add.graphics()
  g.fillStyle(0x211b1b, 1)
  g.fillRoundedRect(18, 24, 82, 40, 15)
  g.fillCircle(100, 30, 22)
  g.fillStyle(0x5b4a42, 1)
  g.fillTriangle(87, 14, 98, 0, 105, 19)
  g.fillTriangle(106, 14, 125, 2, 118, 27)
  g.fillRoundedRect(113, 31, 34, 14, 7)
  g.fillStyle(0xf05a5a, 1)
  g.fillCircle(105, 27, 6)
  g.fillStyle(0x0f0d0d, 1)
  g.fillCircle(143, 37, 4)
  g.lineStyle(8, 0x120f0f, 1)
  g.lineBetween(20, 38, 3, 21)
  g.fillStyle(0xcc7722, 1)
  g.fillRect(38, 62, 9, 16)
  g.fillRect(76, 62, 9, 16)
  g.generateTexture('boss_placeholder', 154, 84)
  g.destroy()
}

function createBaobab(scene) {
  if (scene.textures.exists('baobab_placeholder')) return

  const g = scene.add.graphics()
  g.fillStyle(0x8b5a2b, 1)
  g.fillRoundedRect(34, 58, 56, 126, 20)
  g.fillStyle(0x6f431e, 1)
  g.fillRect(56, 70, 8, 108)
  g.fillStyle(0x1f7a3f, 1)
  g.fillCircle(64, 46, 48)
  g.fillStyle(0x2e8b57, 1)
  g.fillCircle(30, 68, 28)
  g.fillCircle(96, 70, 30)
  g.fillStyle(0xffe066, 1)
  g.fillCircle(45, 38, 8)
  g.generateTexture('baobab_placeholder', 128, 190)
  g.destroy()
}

function createSmallBaobab(scene) {
  if (scene.textures.exists('baobab_small')) return

  const g = scene.add.graphics()
  g.fillStyle(0x5f3a1c, 1)
  g.fillRoundedRect(22, 42, 32, 86, 14)
  g.fillStyle(0x7b4b23, 1)
  g.fillRoundedRect(12, 78, 52, 28, 13)
  g.fillStyle(0x1f7a3f, 1)
  g.fillCircle(38, 34, 32)
  g.fillStyle(0x2e8b57, 1)
  g.fillCircle(18, 48, 18)
  g.fillCircle(58, 48, 18)
  g.generateTexture('baobab_small', 76, 132)
  g.destroy()
}

function createForestTree(scene) {
  if (scene.textures.exists('forest_tree')) return

  const g = scene.add.graphics()
  g.fillStyle(0x6f431e, 1)
  g.fillRect(22, 42, 10, 42)
  g.fillStyle(0x1f7a3f, 1)
  g.fillCircle(27, 36, 28)
  g.fillStyle(0x50c878, 1)
  g.fillCircle(13, 44, 16)
  g.fillCircle(42, 45, 17)
  g.generateTexture('forest_tree', 56, 88)
  g.destroy()
}

function createSeed(scene) {
  if (scene.textures.exists('seed_placeholder')) return

  const g = scene.add.graphics()
  g.fillStyle(0xffe066, 1)
  g.fillCircle(20, 20, 14)
  g.lineStyle(4, 0x50c878, 1)
  g.strokeCircle(20, 20, 18)
  g.lineStyle(2, 0xf4ead2, 1)
  g.lineBetween(20, 8, 20, 32)
  g.generateTexture('seed_placeholder', 42, 42)
  g.destroy()
}

function createHeart(scene) {
  if (scene.textures.exists('heart_full')) return

  const full = scene.add.graphics()
  full.fillStyle(0xf05a5a, 1)
  full.fillCircle(9, 9, 7)
  full.fillCircle(21, 9, 7)
  full.fillTriangle(3, 12, 27, 12, 15, 28)
  full.lineStyle(2, 0xf4ead2, 1)
  full.strokeCircle(9, 9, 7)
  full.strokeCircle(21, 9, 7)
  full.generateTexture('heart_full', 30, 30)
  full.destroy()

  const empty = scene.add.graphics()
  empty.lineStyle(2, 0xf4ead2, 0.8)
  empty.strokeCircle(9, 9, 7)
  empty.strokeCircle(21, 9, 7)
  empty.strokeTriangle(3, 12, 27, 12, 15, 28)
  empty.generateTexture('heart_empty', 30, 30)
  empty.destroy()
}

function createTsingyRock(scene) {
  if (scene.textures.exists('tsingy_rock')) return

  const g = scene.add.graphics()
  g.fillStyle(0x8a8d86, 1)
  g.fillTriangle(0, 34, 15, 0, 30, 34)
  g.fillStyle(0xc7c7c7, 1)
  g.fillTriangle(11, 12, 15, 0, 19, 12)
  g.generateTexture('tsingy_rock', 32, 36)
  g.destroy()
}

function createTrailPebble(scene) {
  if (scene.textures.exists('trail_pebble')) return

  const g = scene.add.graphics()
  g.fillStyle(0xf4ead2, 1)
  g.fillEllipse(12, 8, 24, 14)
  g.generateTexture('trail_pebble', 24, 16)
  g.destroy()
}
