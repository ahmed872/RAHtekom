import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Link, useLocation } from 'react-router-dom';
import { Plane, FileText, Code, Home, MessageCircle, Globe, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';
import servicesData from './lib/servicesData';
import logo from './assets/rahtakom_logo.png';

const Header = ({ currentLang, toggleLanguage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      <motion.header 
        className="App-header"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 120 }}
      >
        <div className="logo-container">
          <img src={logo} alt="راحتكوم Logo" className="logo" />
          <span className="logo-text">
            {currentLang === 'ar' ? 'راحتكوم' : 'Rahtakom'}
          </span>
        </div>
        
        <nav className="nav-menu">
          <Link 
            to="/" 
            className={location.pathname === '/' ? 'text-blue-300' : ''}
          >
            {currentLang === 'ar' ? 'الرئيسية' : 'Home'}
          </Link>
          <Link 
            to="/travel" 
            className={location.pathname === '/travel' ? 'text-blue-300' : ''}
          >
            {servicesData[currentLang].travel.title}
          </Link>
          <Link 
            to="/office" 
            className={location.pathname === '/office' ? 'text-blue-300' : ''}
          >
            {servicesData[currentLang].office.title}
          </Link>
          <Link 
            to="/tech" 
            className={location.pathname === '/tech' ? 'text-blue-300' : ''}
          >
            {servicesData[currentLang].tech.title}
          </Link>
          <Link 
            to="/other" 
            className={location.pathname === '/other' ? 'text-blue-300' : ''}
          >
            {servicesData[currentLang].other.title}
          </Link>
        </nav>

        <div className="header-actions">
          <motion.button 
            onClick={toggleLanguage} 
            className="language-toggle"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Globe className="w-5 h-5 inline mr-2" />
            {currentLang === 'ar' ? 'English' : 'العربية'}
          </motion.button>
          <motion.a 
            href="https://wa.me/201093033884" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="whatsapp-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MessageCircle className="w-5 h-5 inline mr-2" />
            {currentLang === 'ar' ? 'واتساب' : 'WhatsApp'}
          </motion.a>
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.header>
      
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Link to="/" onClick={() => setMobileMenuOpen(false)}>
              {currentLang === 'ar' ? 'الرئيسية' : 'Home'}
            </Link>
            <Link to="/travel" onClick={() => setMobileMenuOpen(false)}>
              {servicesData[currentLang].travel.title}
            </Link>
            <Link to="/office" onClick={() => setMobileMenuOpen(false)}>
              {servicesData[currentLang].office.title}
            </Link>
            <Link to="/tech" onClick={() => setMobileMenuOpen(false)}>
              {servicesData[currentLang].tech.title}
            </Link>
            <Link to="/other" onClick={() => setMobileMenuOpen(false)}>
              {servicesData[currentLang].other.title}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const HomePage = ({ currentLang }) => {
  const titleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.3 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  const services = [
    { 
      title: servicesData[currentLang].travel.title, 
      icon: Plane, 
      link: '/travel',
      description: currentLang === 'ar' ? 'خدمات السفر والتسهيلات' : 'Travel and facilitation services'
    },
    { 
      title: servicesData[currentLang].office.title, 
      icon: FileText, 
      link: '/office',
      description: currentLang === 'ar' ? 'الخدمات المكتبية والإدارية' : 'Office and administrative services'
    },
    { 
      title: servicesData[currentLang].tech.title, 
      icon: Code, 
      link: '/tech',
      description: currentLang === 'ar' ? 'الخدمات التقنية والبرمجة' : 'Technical and programming services'
    },
    { 
      title: servicesData[currentLang].other.title, 
      icon: Home, 
      link: '/other',
      description: currentLang === 'ar' ? 'خدمات أخرى متنوعة' : 'Various other services'
    }
  ];

  return (
    <div>
      <section className="hero-section">
        <div className="max-w-4xl mx-auto px-4">
          <motion.h1 
            className="hero-title"
            variants={titleVariants}
            initial="hidden"
            animate="visible"
          >
            {currentLang === 'ar' ? 'راحتكوم - خدماتك في راحة بيتك' : 'Rahtakom - Your Services at Home Comfort'}
          </motion.h1>
          <motion.p 
            className="hero-subtitle"
            variants={subtitleVariants}
            initial="hidden"
            animate="visible"
          >
            {currentLang === 'ar' 
              ? 'نقدم لك جميع الخدمات التي تحتاجها وأنت في راحة منزلك. من خدمات السفر إلى الخدمات التقنية، كلها بضغطة زر واحدة.'
              : 'We provide all the services you need from the comfort of your home. From travel services to technical solutions, all at the click of a button.'
            }
          </motion.p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.2 } }
            }}
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to={service.link} className="block">
                  <div className="service-card h-full">
                    <service.icon className="service-icon" />
                    <h3 className="service-name">{service.title}</h3>
                    <p className="text-gray-600 text-center mb-4">{service.description}</p>
                    <div className="request-button">
                      {currentLang === 'ar' ? 'استكشف الخدمات' : 'Explore Services'}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

const TravelPage = ({ currentLang }) => {
  const services = servicesData[currentLang].travel.services;
  const whatsappNumber = '201093033884';

  return (
    <div className="service-page">
      <div className="flying-plane"></div>
      
      <section className="service-hero">
        <div className="max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {servicesData[currentLang].travel.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {currentLang === 'ar' 
              ? 'نسهل عليك جميع إجراءات السفر والتنقل'
              : 'We make all your travel and transportation procedures easy'
            }
          </motion.p>
        </div>
      </section>

      <div className="service-grid">
        {services.map((service, index) => (
          <motion.div 
            key={index} 
            className="service-card"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ scale: 1.03 }}
          >
            <Plane className="service-icon" />
            <h3 className="service-name">{service.name}</h3>
            <a 
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(service.whatsappMessage)}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="request-button"
            >
              {currentLang === 'ar' ? 'اطلب الخدمة' : 'Request Service'}
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const OfficePage = ({ currentLang }) => {
  const services = servicesData[currentLang].office.services;
  const whatsappNumber = '201093033884';
  const [typingText, setTypingText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const texts = currentLang === 'ar' 
    ? ['إدخال البيانات...', 'تصميم السيرة الذاتية...', 'تصميم الكروت...', 'الطباعة والتصميم...']
    : ['Data Entry...', 'CV Design...', 'Card Design...', 'Printing & Design...'];

  useEffect(() => {
    const currentText = texts[currentIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (typingText.length < currentText.length) {
          setTypingText(currentText.slice(0, typingText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (typingText.length > 0) {
          setTypingText(typingText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [typingText, currentIndex, isDeleting, texts]);

  return (
    <div className="service-page">
      <div className="typing-text">
        {typingText}<span className="typing-cursor">|</span>
      </div>
      
      <section className="service-hero">
        <div className="max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {servicesData[currentLang].office.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {currentLang === 'ar' 
              ? 'نوفر لك جميع الخدمات المكتبية والإدارية بأعلى جودة'
              : 'We provide all office and administrative services with the highest quality'
            }
          </motion.p>
        </div>
      </section>

      <div className="service-grid">
        {services.map((service, index) => (
          <motion.div 
            key={index} 
            className="service-card"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ scale: 1.03 }}
          >
            <FileText className="service-icon" />
            <h3 className="service-name">{service.name}</h3>
            <a 
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(service.whatsappMessage)}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="request-button"
            >
              {currentLang === 'ar' ? 'اطلب الخدمة' : 'Request Service'}
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const TechPage = ({ currentLang }) => {
  const services = servicesData[currentLang].tech.services;
  const whatsappNumber = '201093033884';

  const codeSnippets = [
    'function createWebsite() {',
    'const app = new React.App();',
    'app.render(<Component />);',
    'export default MyApp;',
    'npm install dependencies',
    'git commit -m "Update"',
    'docker build -t app .',
    'kubectl apply -f config.yaml'
  ];

  return (
    <div className="service-page">
      {codeSnippets.map((code, index) => (
        <div 
          key={index}
          className="floating-code"
          style={{
            left: `${Math.random() * 80 + 10}%`,
            animationDelay: `${index * -2.5}s`
          }}
        >
          {code}
        </div>
      ))}
      
      <section className="service-hero">
        <div className="max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {servicesData[currentLang].tech.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {currentLang === 'ar' 
              ? 'نطور لك أحدث الحلول التقنية والمواقع الإلكترونية'
              : 'We develop the latest technical solutions and websites for you'
            }
          </motion.p>
        </div>
      </section>

      <div className="service-grid">
        {services.map((service, index) => (
          <motion.div 
            key={index} 
            className="service-card"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ scale: 1.03 }}
          >
            <Code className="service-icon" />
            <h3 className="service-name">{service.name}</h3>
            <a 
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(service.whatsappMessage)}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="request-button"
            >
              {currentLang === 'ar' ? 'اطلب الخدمة' : 'Request Service'}
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const OtherPage = ({ currentLang }) => {
  const services = servicesData[currentLang].other.services;
  const whatsappNumber = '201093033884';

  return (
    <div className="service-page">
      <section className="service-hero">
        <div className="max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {servicesData[currentLang].other.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {currentLang === 'ar' 
              ? 'نقدم خدمات متنوعة أخرى حسب احتياجاتك'
              : 'We provide various other services according to your needs'
            }
          </motion.p>
        </div>
      </section>

      <div className="service-grid">
        {services.map((service, index) => (
          <motion.div 
            key={index} 
            className="service-card"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ scale: 1.03 }}
          >
            <Home className="service-icon" />
            <h3 className="service-name">{service.name}</h3>
            <a 
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(service.whatsappMessage)}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="request-button"
            >
              {currentLang === 'ar' ? 'اطلب الخدمة' : 'Request Service'}
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const Footer = ({ whatsappNumber, currentLang }) => {
  return (
    <footer className="App-footer">
      <div className="footer-content">
        <div className="footer-contact">
          <p>
            {currentLang === 'ar' ? 'رقم الهاتف والواتساب:' : 'Phone and WhatsApp:'} 
            <span className="font-bold ml-2">01093033884</span>
          </p>
        </div>
        <div className="footer-social">
          <div className="text-blue-200">
            {currentLang === 'ar' ? 'تابعنا على وسائل التواصل الاجتماعي' : 'Follow us on social media'}
          </div>
        </div>
        <div className="footer-copyright">
          <p>&copy; {new Date().getFullYear()} {currentLang === 'ar' ? 'راحتكوم - جميع الحقوق محفوظة' : 'Rahtakom - All rights reserved'}</p>
        </div>
      </div>
    </footer>
  );
};

const FloatingWhatsApp = ({ currentLang }) => {
  return (
    <motion.a 
      href="https://wa.me/201093033884" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="floating-whatsapp"
      title={currentLang === 'ar' ? 'تواصل معنا عبر الواتساب' : 'Contact us via WhatsApp'}
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, delay: 0.5 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <MessageCircle />
    </motion.a>
  );
};

function App() {
  const [currentLang, setCurrentLang] = useState('ar');
  const whatsappNumber = '201093033884';

  const toggleLanguage = () => {
    setCurrentLang((prevLang) => (prevLang === 'ar' ? 'en' : 'ar'));
  };

  return (
    <Router>
      <div className={`App ${currentLang === 'ar' ? 'rtl' : 'ltr'}`} dir={currentLang === 'ar' ? 'rtl' : 'ltr'}>
        <Header currentLang={currentLang} toggleLanguage={toggleLanguage} />
        
        <main>
          <Routes>
            <Route path="/" element={<HomePage currentLang={currentLang} />} />
            <Route path="/travel" element={<TravelPage currentLang={currentLang} />} />
            <Route path="/office" element={<OfficePage currentLang={currentLang} />} />
            <Route path="/tech" element={<TechPage currentLang={currentLang} />} />
            <Route path="/other" element={<OtherPage currentLang={currentLang} />} />
          </Routes>
        </main>
        
        <Footer whatsappNumber={whatsappNumber} currentLang={currentLang} />
        <FloatingWhatsApp currentLang={currentLang} />
      </div>
    </Router>
  );
}

export default App;

