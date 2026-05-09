import { Scene } from '@tialops/maki'

const QUESTIONS = [
  {
    title: 'Question Culture',
    question: 'Madagascar est connue pour ses cameleons car...',
    choices: [
      'ils viennent tous d Europe',
      'beaucoup d especes y sont endemiques',
      'ils ne vivent que dans le desert'
    ],
    answer: 1,
    correction: 'Exact : beaucoup de cameleons de Madagascar sont endemiques, c est-a-dire qu on ne les trouve naturellement que dans cette region du monde.'
  },
  {
    title: 'Question Nature',
    question: 'Pourquoi un cameleon change-t-il souvent de couleur ?',
    choices: [
      'uniquement pour devenir invisible',
      'pour dormir plus longtemps',
      'pour communiquer et reguler sa temperature'
    ],
    answer: 2,
    correction: 'Bonne correction : la couleur sert surtout a communiquer, montrer son humeur, attirer un partenaire ou aider a gerer la chaleur.'
  },
  {
    title: 'Question Observation',
    question: 'Quel pouvoir rend le cameleon tres fort pour reperer Koto ?',
    choices: [
      'il vole comme un oiseau',
      'ses yeux peuvent regarder dans deux directions',
      'il respire sous l eau'
    ],
    answer: 1,
    correction: 'Oui : ses yeux bougent presque independamment, ce qui l aide a surveiller autour de lui avant de viser avec sa langue.'
  }
]

export default class QuizScene extends Scene {
  constructor() {
    super('QuizScene')
  }

  create(data = {}) {
    this.questionIndex = data.questionIndex ?? 0
    this.nextScene = data.nextScene ?? 'TsingyScene'
    this.question = QUESTIONS[this.questionIndex] ?? QUESTIONS[0]
    this.answered = false

    this.cameras.main.setBackgroundColor('#163b2f')
    this.add.rectangle(400, 300, 800, 600, 0x102820, 1)
    this.add.rectangle(400, 300, 720, 500, 0x244527, 0.94)
    this.add.rectangle(400, 300, 690, 470, 0x000000, 0).setStrokeStyle(3, 0xcc7722)
    this.add.text(580, 82, `${this.questionIndex + 1}/3`, {
      fontSize: '18px',
      fill: '#50c878',
      fontFamily: 'Georgia'
    })

    this.add.text(70, 75, this.question.title, {
      fontSize: '34px',
      fill: '#cc7722',
      fontFamily: 'Georgia',
      fontStyle: 'bold'
    })

    this.add.text(70, 132, 'Aide Koto a apprendre avant de continuer :', {
      fontSize: '16px',
      fill: '#50c878',
      fontFamily: 'Georgia'
    })

    this.add.text(70, 164, this.question.question, {
      fontSize: '23px',
      fill: '#f4ead2',
      fontFamily: 'Georgia',
      wordWrap: { width: 660 }
    })

    this.choiceTexts = this.question.choices.map((choice, index) => {
      const y = 250 + index * 58
      const label = `${index + 1}. ${choice}`
      const text = this.add.text(95, y, label, {
        fontSize: '20px',
        fill: '#ffffff',
        backgroundColor: '#2f3a38',
        padding: { x: 14, y: 10 },
        wordWrap: { width: 600 }
      }).setInteractive()

      text.on('pointerdown', () => this.answer(index))
      return text
    })

    this.feedbackText = this.add.text(70, 430, 'Clique une reponse ou appuie sur 1, 2, 3.', {
      fontSize: '18px',
      fill: '#50c878',
      fontFamily: 'Georgia',
      wordWrap: { width: 660 }
    })

    this.input.keyboard.on('keydown-ONE', () => this.answer(0))
    this.input.keyboard.on('keydown-TWO', () => this.answer(1))
    this.input.keyboard.on('keydown-THREE', () => this.answer(2))
    this.input.keyboard.on('keydown-SPACE', () => this.continue())
  }

  answer(index) {
    if (this.answered) return
    this.answered = true

    this.choiceTexts.forEach((text, choiceIndex) => {
      if (choiceIndex === this.question.answer) {
        text.setStyle({ fill: '#50c878' })
      } else if (choiceIndex === index) {
        text.setStyle({ fill: '#ff7777' })
      }
    })

    const prefix = index === this.question.answer ? 'Correct ! ' : 'Pas tout a fait. '
    this.feedbackText.setText(`${prefix}${this.question.correction}\n\nAppuie sur ESPACE pour continuer.`)
  }

  continue() {
    if (!this.answered) return
    this.scene.start(this.nextScene)
  }
}
