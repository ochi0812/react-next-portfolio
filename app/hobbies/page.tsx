'use client'

import { motion } from 'framer-motion'

export default function HobbiesPage() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const hobbies = [
    {
      title: 'プログラミング',
      emoji: '👨‍💻',
      description: '新しい技術を学び、個人プロジェクトを開発することが最大の趣味です。特にWebアプリケーションの開発に情熱を注いでいます。',
      skills: ['コーディング', 'デバッグ', '新技術の習得', 'オープンソース貢献'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'デザイン',
      emoji: '🎨',
      description: 'UI/UXデザインやグラフィックデザインを学び、美しく使いやすいインターフェースを作ることに喜びを感じています。',
      skills: ['UIデザイン', 'プロトタイピング', 'カラー理論', 'タイポグラフィ'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: '読書',
      emoji: '📖',
      description: '技術書からSF小説まで幅広く読書を楽しんでいます。知識を深め、想像力を広げる大切な時間です。',
      skills: ['速読', '要約', '批判的思考', '知識の体系化'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: '写真撮影',
      emoji: '📷',
      description: '街歩きをしながら、美しい風景や印象的な瞬間を捉えることを楽しんでいます。構図やライティングの研究も行っています。',
      skills: ['構図作り', '露出調整', 'レタッチング', 'ストーリーテリング'],
      color: 'from-orange-500 to-red-500'
    },
    {
      title: '音楽鑑賞',
      emoji: '🎧',
      description: '様々なジャンルの音楽を聴きながら、作業効率を上げたり、リラックスしたりしています。',
      skills: ['プレイリスト作成', 'ジャンル研究', 'アーティスト発掘', 'サウンド分析'],
      color: 'from-indigo-500 to-purple-500'
    },
    {
      title: '学習・自己啓発',
      emoji: '🚀',
      description: 'オンラインコースやセミナーに参加し、常にスキルアップを目指しています。成長し続けることが私のモットーです。',
      skills: ['オンライン学習', 'スキル習得', '目標設定', '自己分析'],
      color: 'from-yellow-500 to-orange-500'
    }
  ]

  return (
    <div className="min-h-screen px-6 py-24">
      <div className="container mx-auto max-w-6xl">
        <motion.h1
          {...fadeInUp}
          className="text-5xl md:text-6xl font-bold mb-4 text-center"
        >
          <span className="gradient-text">好きなこと</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-gray-400 mb-12 text-lg"
        >
          情熱を注いでいる活動と趣味
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {hobbies.map((hobby, index) => (
            <motion.div
              key={hobby.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="glass-effect p-8 rounded-2xl glow-border hover:scale-105 transition-all duration-300"
            >
              <div className="flex items-center mb-4">
                <span className="text-5xl mr-4">{hobby.emoji}</span>
                <h2 className="text-2xl font-bold gradient-text">{hobby.title}</h2>
              </div>

              <p className="text-gray-400 mb-6 leading-relaxed">
                {hobby.description}
              </p>

              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-primary mb-3">関連スキル</h4>
                <div className="grid grid-cols-2 gap-2">
                  {hobby.skills.map((skill, idx) => (
                    <div
                      key={idx}
                      className={`px-3 py-2 bg-gradient-to-r ${hobby.color} bg-opacity-20 rounded-lg text-xs font-medium text-center`}
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="glass-effect p-8 rounded-2xl text-center"
        >
          <h3 className="text-2xl font-bold gradient-text mb-4">
            <span className="text-3xl mr-2">💭</span>
            モットー
          </h3>
          <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            「学び続け、創造し続ける」<br />
            <span className="text-base text-gray-400 mt-2 block">
              技術とクリエイティビティを融合させ、世界をより良い場所にすることを目指しています。
              毎日少しずつでも成長し、新しいことに挑戦することを大切にしています。
            </span>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
