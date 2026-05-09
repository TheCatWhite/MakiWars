import { Scene } from '@tialops/maki'
import { createCommonTextures } from './visuals.js'

export default class StoryScene extends Scene {
  constructor() {
    super('StoryScene')
  }

  create() {
    createCommonTextures(this)
    this.cameras.main.setBackgroundColor('#163b2f')

    this.add.rectangle(400, 300, 800, 600, 0x102820, 1)
    this.add.rectangle(400, 520, 800, 160, 0x244527, 1)
    ;[
      [70, 450, 0.78],
      [170, 480, 0.56],
      [650, 455, 0.82],
      [735, 485, 0.58],
      [560, 500, 0.48]
    ].forEach(([x, y, scale]) => {
      this.add.image(x, y, 'baobab_small').setScale(scale).setAlpha(0.68)
    })
    for (let x = 25; x < 800; x += 52) {
      this.add.image(x, 535 + (x % 2) * 10, 'forest_tree').setScale(0.58).setAlpha(0.52)
    }

    this.add.rectangle(400, 286, 700, 430, 0x244527, 0.9)
    this.add.rectangle(400, 286, 670, 400, 0x000000, 0).setStrokeStyle(3, 0xcc7722)
    this.add.rectangle(400, 92, 670, 46, 0x102820, 0.65)

    this.pages = [
      {
        title: 'Les Graines de Vie',
        body: [
          'Depuis des siècles, les tribus de lémuriens de Madagascar protègent les Graines de Vie,',
          'des reliques cachées au sommet des Baobabs sacrés.',
          'Tant que leur lumière veille sur notre île, les forêts respirent, les saisons dansent,',
          'et les villages vivent en harmonie.'
        ]
      },
      {
        title: "L'Ombre Des Fossa-Garous",
        body: [
          'Mais une nuit, les Fossa-Garous volent les graines pour plonger Madagascar',
          'dans un hiver éternel.',
          'Le village de Koto tombe sous l’attaque. Le jeune Maki Catta, maladroit mais courageux,',
          'se relève seul avec son bâton de bois de rose.'
        ]
      },
      {
        title: 'La Quête De Koto',
        body: [
          'Traverse les Tsingy, protège l’Allée des Baobabs, puis affronte le Chef Fossa',
          'au Pic Boby.',
          'Ton but : récupérer la Graine de Vie et sauver les forêts de Madagascar.',
          'Flèches pour bouger, ESPACE pour attaquer.'
        ]
      }
    ]

    this.pageIndex = 0
    this.titleText = this.add.text(82, 74, '', {
      fontSize: '42px',
      fill: '#cc7722',
      fontFamily: 'Georgia',
      fontStyle: 'bold'
    })

    this.bodyText = this.add.text(82, 160, '', {
      fontSize: '22px',
      fill: '#f4ead2',
      fontFamily: 'Georgia',
      lineSpacing: 12,
      wordWrap: { width: 630 }
    })

    this.promptText = this.add.text(82, 470, '', {
      fontSize: '18px',
      fill: '#50c878',
      fontFamily: 'Georgia'
    })

    this.progressText = this.add.text(650, 88, '', {
      fontSize: '18px',
      fill: '#50c878',
      fontFamily: 'Georgia'
    })

    this.input.keyboard.on('keydown-SPACE', () => this.nextPage())
    this.input.on('pointerdown', () => this.nextPage())
    this.renderPage()
  }

  renderPage() {
    const page = this.pages[this.pageIndex]
    this.titleText.setText(page.title)
    this.bodyText.setText(page.body.join('\n'))
    this.progressText.setText(`${this.pageIndex + 1}/${this.pages.length}`)
    this.promptText.setText(
      this.pageIndex === this.pages.length - 1
        ? 'Appuie sur ESPACE pour commencer aux Tsingy'
        : 'Appuie sur ESPACE pour continuer'
    )
  }

  nextPage() {
    if (this.pageIndex < this.pages.length - 1) {
      this.pageIndex++
      this.renderPage()
      return
    }

    this.scene.start('QuizScene', {
      questionIndex: 0,
      nextScene: 'TsingyScene'
    })
  }
}