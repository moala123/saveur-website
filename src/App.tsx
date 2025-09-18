import React, { useState, useEffect } from 'react';
import * as echarts from 'echarts';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import '@fortawesome/fontawesome-free/css/all.min.css';

type MenuItemProps = {
  name: string;
  desc: string;
  img: string;
};

const MenuItem: React.FC<MenuItemProps> = ({ name, desc, img }) => (
  <div className="bg-white shadow-xl rounded-lg overflow-hidden transform hover:scale-105 transition-all">
    <img
      src={img}
      alt={name}
      className="w-full h-48 object-cover transition-all transform hover:scale-110 duration-300 ease-in-out"
      onError={(e) => e.currentTarget.src = 'https://via.placeholder.com/800x600?text=Image+Not+Available'}  // صورة بديلة
    />
    <div className="p-6">
      <h3 className="font-bold text-lg mb-2 text-indigo-600 hover:text-indigo-700">{name}</h3>
      <p className="text-gray-600 mb-4">{desc}</p>
      <button className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 text-white py-2 px-6 rounded-lg transform hover:scale-110 transition-all duration-300 ease-in-out">
        اطلب الآن
      </button>
    </div>
  </div>
);

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState<'starters' | 'main' | 'desserts' | 'drinks'>('starters');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeInContent {
        0% { opacity: 0; transform: translateY(50px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      .fadeInContent {
        animation: fadeInContent 1.2s ease-out forwards;
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  useEffect(() => {
    const chartDom = document.getElementById('dish-chart');
    if (chartDom) {
      const chart = echarts.init(chartDom);
      chart.setOption({
        tooltip: { trigger: 'item' },
        series: [
          {
            type: 'pie',
            radius: '50%',
            data: [
              { value: 40, name: 'Starters' },
              { value: 30, name: 'Main Dishes' },
              { value: 20, name: 'Desserts' },
              { value: 10, name: 'Drinks' },
            ],
          },
        ],
      });
    }
  }, []);

  const menuData: Record<string, MenuItemProps[]> = {
    starters: [
      {
        name: 'Bruschetta',
        desc: 'Tomato, basil, olive oil',
        img: 'https://images.unsplash.com/photo-1604908177522-bf6f6e24f0ca?auto=format&fit=crop&w=800&q=80',
      },
      {
        name: 'Caesar Salad',
        desc: 'Crisp romaine, parmesan',
        img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
      },
    ],
    main: [
      {
        name: 'Grilled Salmon',
        desc: 'With lemon butter sauce',
        img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
      },
    ],
    desserts: [
      {
        name: 'Cheesecake',
        desc: 'Classic New York style',
        img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80',
      },
    ],
    drinks: [
      {
        name: 'Mojito',
        desc: 'Mint, lime, soda',
        img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
      },
    ],
  };

  return (
    <div className="font-sans text-gray-800">
      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 py-2 shadow-md' : 'bg-transparent py-4'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center relative">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className={`text-3xl font-bold ${isScrolled ? 'text-white' : 'text-gray-900'}`}>
            SAVEUR
          </button>
          {/* Menu Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" className={`hover:text-yellow-400 transition-colors ${isScrolled ? 'text-white' : 'text-gray-800'}`}>About</a>
            <a href="#menu" className={`hover:text-yellow-400 transition-colors ${isScrolled ? 'text-white' : 'text-gray-800'}`}>Menu</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="h-screen bg-cover bg-center flex items-center justify-center text-center relative" style={{ backgroundImage: 'url(https://picsum.photos/1920/1080)' }}>
        <h1 className="text-5xl md:text-7xl text-white font-bold drop-shadow-lg fadeInContent">Welcome to SAVEUR</h1>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-gradient-to-r from-yellow-100 to-pink-100">
        <div className="container mx-auto px-6 fadeInContent">
          <h2 className="text-4xl font-bold text-center mb-12 text-indigo-600">Our Menu</h2>
          {/* Tabs */}
          <div className="flex justify-center space-x-4 mb-8">
            {(['starters', 'main', 'desserts', 'drinks'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full text-lg font-medium ${activeTab === tab ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white' : 'bg-white text-gray-700 border-2 border-gray-300 hover:bg-indigo-50'}`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Menu Items */}
          <div className="grid md:grid-cols-3 gap-6">
            {menuData[activeTab].map(({ name, desc, img }) => (
              <MenuItem key={name} name={name} desc={desc} img={img} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Dishes Chart */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-8 text-indigo-600 fadeInContent">Popular Dishes</h2>
          <div id="dish-chart" style={{ width: '100%', height: '400px' }}></div>
        </div>
      </section>

      {/* Carousel Section */}
      <section className="py-20 bg-gradient-to-r from-purple-100 to-pink-100">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-8 text-indigo-600">Customer Reviews</h2>
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000 }}
            spaceBetween={30}
            slidesPerView={1}
          >
            <SwiperSlide>
              <div className="bg-white p-8 shadow rounded-lg text-center">
                <p className="mb-4">"Amazing food and great service!"</p>
                <span className="font-bold text-indigo-600">- John</span>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="bg-white p-8 shadow rounded-lg text-center">
                <p className="mb-4">"Best restaurant in town."</p>
                <span className="font-bold text-indigo-600">- Sarah</span>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-indigo-600 text-white py-10">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm">© 2025 SAVEUR, All Rights Reserved</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
