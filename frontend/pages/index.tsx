import React from 'react';

export default function Home() {
  return (
    <div dir="rtl" className="min-h-screen bg-gradient-to-b from-neutral-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white text-xl font-bold">
              S
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-cairoBold text-primary">ستارت فكس</h1>
              <p className="text-xs text-neutral-600">StartFix</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#" className="text-sm text-neutral-700 hover:text-primary">
              المنتجات
            </a>
            <a href="#" className="text-sm text-neutral-700 hover:text-primary">
              من نحن
            </a>
            <a href="#" className="text-sm text-neutral-700 hover:text-primary">
              اتصل بنا
            </a>
          </nav>
          <button className="bg-primary text-white px-6 py-2 rounded text-sm font-medium hover:bg-opacity-90">
            السلة
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 md:py-24 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-cairoBold text-primary mb-4">
            ابدأ بثقة
          </h2>
          <p className="text-lg md:text-xl text-neutral-700 mb-8">
            مشبك بطارية نحاسي احترافي — تركيب متخصص وضمان 6 أشهر
          </p>
          <button className="bg-accent text-white px-8 py-3 rounded-lg text-lg font-bold hover:bg-opacity-90">
            اطلب تركيب الآن
          </button>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 bg-primary bg-opacity-5">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
          {['الثقة', 'المتانة', 'الأمان'].map((benefit) => (
            <div key={benefit} className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="text-lg font-cairoBold text-primary">{benefit}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-neutral-400">© 2026 StartFix — جميع الحقوق محفوظة</p>
        </div>
      </footer>
    </div>
  );
}
