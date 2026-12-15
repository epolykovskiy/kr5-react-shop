export const categories = [
  {
    id: 'shoes',
    title: 'Обувь',
    icon: '👟',
    description: 'Тапочки, сабо и резиновые сапоги с фирменным логотипом.',
  },
  {
    id: 'socks',
    title: 'Носки',
    icon: '🧦',
    description: 'Классические и полосатые носки для повседневной носки.',
  },
  {
    id: 'clothes',
    title: 'Одежда',
    icon: '👕',
    description: 'Футболка с крупным логотипом 1С.',
  },
  {
    id: 'accessories',
    title: 'Аксессуары',
    icon: '🎒',
    description: 'Термокружка, шоппер и коврик для мыши.',
  },
]

export const categoryOptions = categories.map((category) => ({
  value: category.id,
  label: category.title,
}))
