'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

export default function ProfilePage() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  return (
    <div className="min-h-screen px-6 py-24">
      <div className="container mx-auto max-w-4xl">
        <motion.h1
          {...fadeInUp}
          className="text-5xl md:text-6xl font-bold mb-12 text-center"
        >
          <span className="gradient-text">プロフィール</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-effect p-8 rounded-2xl mb-8 glow-border"
        >
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            <div className="w-48 h-48 rounded-full overflow-hidden bg-gradient-to-br from-primary to-secondary p-1">
              <div className="w-full h-full rounded-full overflow-hidden bg-dark">
                <Image
                  src="/profile.jpg"
                  alt="Kirato Ochi"
                  width={192}
                  height={192}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-4 gradient-text">落　煌人</h2>
              <p className="text-xl text-gray-300 mb-2">Kirato Ochi</p>
              <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary mb-6"></div>
              <p className="text-gray-400 leading-relaxed">
               京都デザイン＆テクノロジー専門学校のITプログラマー専攻の1年です。
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass-effect p-8 rounded-2xl mb-8"
        >
          <h3 className="text-2xl font-bold mb-6 gradient-text flex items-center">
            <span className="text-3xl mr-3">🎓</span>
            所属学科・コース
          </h3>
          <div className="space-y-6">
            <div className="border-l-4 border-primary pl-6">
              <h4 className="text-xl font-semibold text-light mb-2">学科</h4>
              <p className="text-gray-400">スーパーAI＆テクノロジー科</p>
            </div>
            <div className="border-l-4 border-secondary pl-6">
              <h4 className="text-xl font-semibold text-light mb-2">専攻</h4>
              <p className="text-gray-400">ITプログラマー専攻</p>
            </div>
          </div>
        </motion.div>

 
      </div>
    </div>
  )
}
