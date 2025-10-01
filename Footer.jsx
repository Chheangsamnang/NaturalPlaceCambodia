import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-emerald-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">តំបន់ទេសចរណ៍ធម្មជាតិនៅកម្ពុជា</h3>
            <p className="text-sm text-white/80">
              រកឃើញដំណើរកម្សាន្តធម្មជាតិដ៏ស្រស់ស្អាតទូទាំងប្រទេស។
            </p>
            <p className="text-sm text-white/75 leading-relaxed">
              ប្រភពព័ត៌មាន សន្និដ្ធាន និងមើលកំពូលទេសចរណ៍ ដូចជា ឆ្នេរ បឹង ភ្នំ និងរង្វង់ធម្មជាតិ។
            </p>

            {/* Social Icons */}
            <div className="flex gap-3 mt-2">
              <a
                aria-label="Facebook"
                href="https://www.facebook.com/share/19izRTa9km/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md bg-white/10 hover:bg-white/20 transition"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2.2v-2.9h2.2V9.4c0-2.2 1.3-3.4 3.2-3.4.9 0 1.9.16 1.9.16v2.1h-1.1c-1.1 0-1.4.67-1.4 1.35v1.63h2.5l-.4 2.9h-2.1v7A10 10 0 0022 12z"/>
                </svg>
              </a>

              <a
                aria-label="Instagram"
                href="https://www.instagram.com/alex.nang12"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md bg-white/10 hover:bg-white/20 transition"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 6.4A4.6 4.6 0 1016.6 13 4.6 4.6 0 0012 8.4zM18.5 6a1.1 1.1 0 11-1.1-1.1A1.1 1.1 0 0118.5 6z"/>
                </svg>
              </a>

              <a
                aria-label="Telegram"
                href="https://t.me/Alexnang11"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md bg-white/10 hover:bg-white/20 transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 0C5.372 0 0 5.372 0 12c0 6.627 5.372 12 12 12s12-5.373 12-12c0-6.628-5.372-12-12-12zm5.268 8.97l-1.753 8.287c-.132.592-.473.736-.957.46l-2.644-1.952-1.274 1.228c-.14.138-.256.256-.524.256l.189-2.677 5.243-4.746c.228-.205-.05-.32-.354-.115l-6.48 4.072-2.795-.873c-.606-.188-.616-.606.127-.895l10.928-4.217c.51-.196.957.127.793.895z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Popular Places */}
          <div>
            <h4 className="text-md font-semibold mb-3">តំបន់ពេញនិយម</h4>
            <ul className="space-y-3 text-white/80 text-sm">
              <li className="flex items-start gap-2">
                <span>🌳</span>
                <div>
                  <p className="font-medium text-white">Cardamom Mountains</p>
                  <p className="text-xs text-white/70">Rainforest with elephants & eco-adventures.</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span>⛰️</span>
                <div>
                  <p className="font-medium text-white">Bokor National Park</p>
                  <p className="text-xs text-white/70">Cool misty mountains & waterfalls.</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span>🏝️</span>
                <div>
                  <p className="font-medium text-white">Koh Rong Island</p>
                  <p className="text-xs text-white/70">White beaches & snorkeling paradise.</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span>💧</span>
                <div>
                  <p className="font-medium text-white">Phnom Kulen National Park</p>
                  <p className="text-xs text-white/70">Sacred mountain with waterfalls & jungle hikes.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-md font-semibold mb-3">ប្រភេទទេសចរណ៍</h4>
            <div className="grid grid-cols-2 gap-2 text-sm text-white/80">
              <a href="#" className="block p-2 rounded-md hover:bg-white/10">ឆ្នេរ & ព្រៃឈើ</a>
              <a href="#" className="block p-2 rounded-md hover:bg-white/10">ភ្នំ & ដំណើរកំសាន្ត</a>
              <a href="#" className="block p-2 rounded-md hover:bg-white/10">ទេសចរណ៍ទឹកធារាសាស្រ្ត</a>
              <a href="#" className="block p-2 rounded-md hover:bg-white/10">ទំនាក់ទំនងសហគមន៍</a>
            </div>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="text-md font-semibold mb-3">ទាក់ទង & ព័ត៌មាន</h4>
            <p className="text-sm text-white/80 mb-3">
              ចូលរួមទទួលអ៊ីមែលព័ត៌មានថ្មីៗពីតំបន់ទេសចរណ៍ និងលំហាត់ដំណើរ។
            </p>

            <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e)=>e.preventDefault()}>
              <label htmlFor="email" className="sr-only">អ៊ីមែល</label>
              <input
                id="email"
                type="email"
                placeholder="អ៊ីមែលរបស់អ្នក"
                className="w-full sm:flex-1 rounded-md border border-white/20 bg-white/5 placeholder:text-white/60 text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
              <button className="px-4 py-2 rounded-md bg-emerald-500 hover:bg-emerald-400 transition font-medium">
                ចុះឈ្មោះ
              </button>
            </form>

            <div className="mt-4 text-sm text-white/70">
              <p>ទូរស័ព្ទ: +855 97 9325 903</p>
              <p>អ៊ីមែល: chheangsamnang.wu@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/70">
            © {new Date().getFullYear()} តំបន់ទេសចរណ៍ធម្មជាតិនៅកម្ពុជា. រក្សាសិទ្ធិគ្រប់យ៉ាង។
          </p>
          <div className="flex items-center gap-4 text-sm text-white/80">
            <a href="#" className="hover:underline">គោលការណ៍ឯកជន</a>
            <a href="#" className="hover:underline">លក្ខខណ្ឌ</a>
            <a href="#" className="hover:underline">ផែនទីគេហទំព័រ</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
