'use client'

import { motion } from 'framer-motion'

export default function FavoritesPage() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const favorites = [
    {
      category: '食べ物',
      emoji: '🍜',
      items: ['ラーメン', '寿司', 'カレー', 'ピザ'],
      description: '特にラーメンが大好きで、色々なお店を巡るのが趣味です。'
    },
    {
      category: '音楽',
      emoji: '🎵',
      items: ['J-POP', '海外HIP-HOP'],
      description: 'コーディング中はEDMやロックを聴いて集中力を高めています。'
    },
    {
      category: '映画・アニメ',
      emoji: '🎬',
      items: ['SF映画', 'アクション', 'アニメ映画', 'ドキュメンタリー'],
      description: '最近ドラマにハマってます'
    },

    {
      category: 'いぬ',
      emoji: '🐕',
      items: ['柴犬', 'ゴールデンレトリバー', 'ちわわ','トイプードル'],
      description: '実家でも飼っていて、動物全般が好きです'
    },
    {
      category: 'ゲーム',
      emoji: '🎮',
      items: ['RPG', 'ストラテジー', 'パズル', 'インディーズゲーム'],
      description: 'APEXやブロスタが好きです。'
    }
  ]

  return (
    <div className="min-h-screen px-6 py-24">
      <div className="container mx-auto max-w-6xl">
        <motion.h1
          {...fadeInUp}
          className="text-5xl md:text-6xl font-bold mb-4 text-center"
        >
          <span className="gradient-text">好きな物</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-gray-400 mb-12 text-lg"
        >
          私の人生を豊かにしてくれる、大切なものたち
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {favorites.map((favorite, index) => (
            <motion.div
              key={favorite.category}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="glass-effect p-8 rounded-2xl glow-border hover:scale-105 transition-all duration-300"
            >
              <div className="flex items-center mb-4">
                <span className="text-5xl mr-4">{favorite.emoji}</span>
                <h2 className="text-2xl font-bold gradient-text">{favorite.category}</h2>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {favorite.items.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-full text-sm font-semibold"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <p className="text-gray-400 leading-relaxed">
                {favorite.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 glass-effect p-8 rounded-2xl text-center"
        >
          <h3 className="text-2xl font-bold gradient-text mb-4">その他</h3>
          <p className="text-gray-400 leading-relaxed">
            散歩や旅館に行ったり、食べ歩き、温泉巡りも好きです。
          </p>
        </motion.div>
      </div>
    </div>
  )
}
