import { Scene } from '@tialops/maki'

export default class MenuScene extends Scene {
  constructor() {
    super('MenuScene')
  }

  create() {
    // Background color (Emerald Forest)
    this.cameras.main.setBackgroundColor('#004d00')

    this.add.text(180, 150, "KOTO'S QUEST", { 
        fontSize: '64px', 
        fill: '#CC7722', 
        fontFamily: 'Georgia',
        fontStyle: 'bold'
    })
    
    this.add.text(250, 230, "The Seed of Life", { 
        fontSize: '32px', 
        fill: '#50C878', 
        fontFamily: 'Georgia'
    })

    const playBtn = this.add.text(350, 400, "JOUER", { 
        fontSize: '40px', 
        fill: '#fff', 
        backgroundColor: '#CC7722',
        padding: { x: 20, y: 10 }
    }).setInteractive()

    playBtn.on('pointerdown', () => {
        this.scene.start('StoryScene')
    })

    this.add.text(225, 500, "Sauve les Graines de Vie de Madagascar", { 
        fontSize: '16px', 
        fill: '#aaa' 
    })
  }
}
