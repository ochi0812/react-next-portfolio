'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold mb-6"
          >
            <span className="gradient-text">落　煌人</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-2xl md:text-4xl text-light mb-8"
          >
            Kirato Ochi
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
          >
            Welcome to my portfolio
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link
              href="/profile"
              className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 glow-border"
            >
              プロフィールを見る
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 glass-effect text-light rounded-lg font-semibold hover:bg-white hover:bg-opacity-10 transition-all duration-300"
            >
              お問い合わせ
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          >
            <Link href="/profile" className="glass-effect p-6 rounded-xl hover:scale-105 transition-all duration-300 glow-border">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-xl font-semibold mb-2 gradient-text">学歴・所属</h3>
              <p className="text-gray-400">所属学科やコースについて</p>
            </Link>

            <Link href="/favorites" className="glass-effect p-6 rounded-xl hover:scale-105 transition-all duration-300 glow-border">
              <div className="text-4xl mb-4">❤️</div>
              <h3 className="text-xl font-semibold mb-2 gradient-text">好きな物</h3>
              <p className="text-gray-400">私の好きなものを紹介</p>
            </Link>

            <Link href="/hobbies" className="glass-effect p-6 rounded-xl hover:scale-105 transition-all duration-300 glow-border">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-2 gradient-text">好きなこと</h3>
              <p className="text-gray-400">趣味や活動について</p>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
