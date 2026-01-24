'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // ここで実際のフォーム送信処理を行う
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', message: '' })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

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
          className="text-5xl md:text-6xl font-bold mb-4 text-center"
        >
          <span className="gradient-text">お問い合わせ</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-gray-400 mb-12 text-lg"
        >
          ご質問やご相談がございましたら、お気軽にお問い合わせください
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="glass-effect p-6 rounded-2xl">
              <div className="flex items-center mb-3">
                <span className="text-3xl mr-4">📧</span>
                <h3 className="text-xl font-bold gradient-text">メール</h3>
              </div>
              <p className="text-gray-400">akito.ochi@example.com</p>
            </div>

            <div className="glass-effect p-6 rounded-2xl">
              <div className="flex items-center mb-3">
                <span className="text-3xl mr-4">📱</span>
                <h3 className="text-xl font-bold gradient-text">SNS</h3>
              </div>
              <div className="space-y-2">
                <a href="#" className="block text-gray-400 hover:text-primary transition-colors">
                  GitHub: @akito-ochi
                </a>
                <a href="#" className="block text-gray-400 hover:text-primary transition-colors">
                  Twitter: @akito_ochi
                </a>
                <a href="#" className="block text-gray-400 hover:text-primary transition-colors">
                  LinkedIn: akito-ochi
                </a>
              </div>
            </div>

            <div className="glass-effect p-6 rounded-2xl">
              <div className="flex items-center mb-3">
                <span className="text-3xl mr-4">📍</span>
                <h3 className="text-xl font-bold gradient-text">所在地</h3>
              </div>
              <p className="text-gray-400">日本</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-effect p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold gradient-text mb-6">メッセージを送る</h3>
            
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <span className="text-6xl mb-4 block">✅</span>
                <p className="text-xl text-primary font-semibold">送信完了しました！</p>
                <p className="text-gray-400 mt-2">ありがとうございます</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-2">
                    お名前
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark/50 border border-gray-600 rounded-lg focus:outline-none focus:border-primary transition-colors text-light"
                    placeholder="山田太郎"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                    メールアドレス
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark/50 border border-gray-600 rounded-lg focus:outline-none focus:border-primary transition-colors text-light"
                    placeholder="example@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-2">
                    メッセージ
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-dark/50 border border-gray-600 rounded-lg focus:outline-none focus:border-primary transition-colors text-light resize-none"
                    placeholder="お問い合わせ内容をご記入ください"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300"
                >
                  送信する
                </button>
              </form>
            )}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="glass-effect p-8 rounded-2xl text-center"
        >
          <h3 className="text-2xl font-bold gradient-text mb-4">お気軽にご連絡ください</h3>
          <p className="text-gray-400 leading-relaxed max-w-2xl mx-auto">
            プロジェクトのご相談、コラボレーションのご提案、技術的な質問など、
            どんな内容でもお気軽にお問い合わせください。
            できる限り迅速に返信させていただきます。
          </p>
        </motion.div>
      </div>
    </div>
  )
}
