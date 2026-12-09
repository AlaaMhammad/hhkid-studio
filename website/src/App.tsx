import { useState, useEffect } from 'react';
import { Home, UtensilsCrossed, User, ShoppingBag } from 'lucide-react';
import { LoginScreen } from './components/LoginScreen';
import { ForgotPassword } from './components/ForgotPassword';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { HomeScreen } from './components/HomeScreen';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';
import { MealOrderScreen } from './components/MealOrderScreen';
import { LandingPage } from './components/LandingPage';
import { BlogPage } from './components/BlogPage';
import { BlogPost } from './components/BlogPost';
import profileImage from 'figma:asset/45b33d4f0f850ef787f5b7d59d433f9263136a87.png';

// تحديث أيقونة التطبيق
if (typeof document !== 'undefined') {
  document.title = 'HHKid Studio - توصيل أكل صحي';
  
  const oldLinks = document.querySelectorAll("link[rel*='icon']");
  oldLinks.forEach(link => link.remove());
  
  const link = document.createElement('link');
  link.rel = 'icon';
  link.href = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='0.9em' font-size='90'>🥗</text></svg>";
  document.head.appendChild(link);
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

export type MealCategory = 'breakfast' | 'main' | 'salads' | 'smoothies' | 'desserts' | 'snacks';
export type OrderStatus = 'preparing' | 'delivering' | 'delivered';

export interface OrderData {
  id: string;
  date: string;
  status: OrderStatus;
  category: MealCategory;
  mealName: string;
  quantity: number;
  price: number;
  deliveryAddress: string;
  deliveryTime: string;
  customerInfo: {
    name: string;
    phone: string;
    email: string;
  };
}

type AppScreen = 
  | 'landing'
  | 'login' 
  | 'forgot-password' 
  | 'signup' 
  | 'home' 
  | 'order' 
  | 'history' 
  | 'profile' 
  | 'account-info' 
  | 'help' 
  | 'privacy' 
  | 'terms'
  | 'blog'
  | 'blog-post';

const DEMO_EMAIL = 'demo@hhkidstudio.site';
const DEMO_ORDERS: OrderData[] = [
  {
    id: '1',
    date: '2026-03-08',
    category: 'breakfast',
    mealName: 'بول أساي مع الفواكه',
    quantity: 2,
    price: 45,
    status: 'delivering',
    deliveryAddress: 'حي النرجس، الرياض',
    deliveryTime: '10:00 صباحاً',
    customerInfo: {
      name: 'هدى ايمن',
      phone: '+966 50 123 4567',
      email: 'demo@hhkidstudio.site'
    }
  },
  {
    id: '2',
    date: '2026-03-07',
    category: 'main',
    mealName: 'سلمون مشوي مع الخضار',
    quantity: 1,
    price: 85,
    status: 'delivered',
    deliveryAddress: 'حي النرجس، الرياض',
    deliveryTime: '14:30 مساءً',
    customerInfo: {
      name: 'هدى ايمن',
      phone: '+966 50 123 4567',
      email: 'demo@hhkidstudio.site'
    }
  },
  {
    id: '3',
    date: '2026-03-06',
    category: 'smoothies',
    mealName: 'سموذي التوت والموز',
    quantity: 3,
    price: 60,
    status: 'delivered',
    deliveryAddress: 'حي النرجس، الرياض',
    deliveryTime: '09:00 صباحاً',
    customerInfo: {
      name: 'هدى ايمن',
      phone: '+966 50 123 4567',
      email: 'demo@hhkidstudio.site'
    }
  }
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('landing');
  const [previousScreen, setPreviousScreen] = useState<AppScreen>('landing');
  const [user, setUser] = useState<User | null>(null);
  const [ordersData, setOrdersData] = useState<OrderData[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedBlogPostId, setSelectedBlogPostId] = useState<string | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('hhkidUser');
    const savedOrdersData = localStorage.getItem('ordersData');
    
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        setIsLoggedIn(true);
        setCurrentScreen('home');
      } catch (error) {
        console.error('Error loading user:', error);
      }
    }

    if (savedOrdersData) {
      try {
        setOrdersData(JSON.parse(savedOrdersData));
      } catch (error) {
        console.error('Error loading orders data:', error);
      }
    }
  }, []);

  useEffect(() => {
    if (ordersData.length > 0) {
      localStorage.setItem('ordersData', JSON.stringify(ordersData));
    }
  }, [ordersData]);

  const handleLogin = (email: string, password: string) => {
    const newUser: User = {
      name: email === DEMO_EMAIL ? 'هدى ايمن' : email.split('@')[0],
      email: email,
      photoURL: profileImage
    };
    setUser(newUser);
    setIsLoggedIn(true);
    localStorage.setItem('hhkidUser', JSON.stringify(newUser));
    
    // Load demo data for demo account
    if (email === DEMO_EMAIL && password === '123456') {
      setOrdersData(DEMO_ORDERS);
      localStorage.setItem('ordersData', JSON.stringify(DEMO_ORDERS));
    }
    
    setCurrentScreen('home');
  };

  const handleSignUp = (newUser: User) => {
    setUser(newUser);
    setIsLoggedIn(true);
    localStorage.setItem('hhkidUser', JSON.stringify(newUser));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setCurrentScreen('landing');
    localStorage.removeItem('hhkidUser');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(false);
    setIsLoggedIn(false);
    setUser(null);
    setOrdersData([]);
    setCurrentScreen('landing');
    localStorage.removeItem('hhkidUser');
    localStorage.removeItem('ordersData');
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('hhkidUser', JSON.stringify(updatedUser));
  };

  const navigateToScreen = (screen: AppScreen) => {
    setPreviousScreen(currentScreen);
    setCurrentScreen(screen);
  };

  const renderScreen = () => {
    // Public screens (accessible without login)
    if (currentScreen === 'landing') {
      return (
        <LandingPage
          onGetStarted={() => setCurrentScreen('login')}
          onBlog={() => setCurrentScreen('blog')}
        />
      );
    }

    if (currentScreen === 'blog') {
      return (
        <BlogPage
          onBack={() => setCurrentScreen('landing')}
          onSelectPost={(postId) => {
            setSelectedBlogPostId(postId);
            setCurrentScreen('blog-post');
          }}
        />
      );
    }

    if (currentScreen === 'blog-post' && selectedBlogPostId) {
      return (
        <BlogPost
          postId={selectedBlogPostId}
          onBack={() => setCurrentScreen('blog')}
        />
      );
    }

    if (currentScreen === 'login') {
      return (
        <LoginScreen
          onLogin={handleLogin}
          onForgotPassword={() => setCurrentScreen('forgot-password')}
          onSignUp={() => setCurrentScreen('signup')}
          onPrivacy={() => navigateToScreen('privacy')}
          onTerms={() => navigateToScreen('terms')}
          onBack={() => setCurrentScreen('landing')}
        />
      );
    }

    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('login')} />;
    }

    if (currentScreen === 'signup') {
      return (
        <SignUp
          onSignUp={handleSignUp}
          onBack={() => setCurrentScreen('login')}
          onPrivacy={() => navigateToScreen('privacy')}
          onTerms={() => navigateToScreen('terms')}
        />
      );
    }

    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen)} />;
    }

    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen)} />;
    }

    // Protected screens (require login)
    if (!isLoggedIn || !user) {
      setCurrentScreen('landing');
      return null;
    }

    switch (currentScreen) {
      case 'home':
        return (
          <HomeScreen
            userName={user.name}
            onOrderNow={() => setCurrentScreen('order')}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            ordersData={ordersData}
          />
        );
      case 'history':
        return (
          <OrderHistory
            onBack={() => setCurrentScreen('home')}
            orders={ordersData}
          />
        );
      case 'profile':
        return (
          <Profile
            user={user}
            onLogout={handleLogout}
            onDeleteAccount={() => setShowDeleteModal(true)}
            onAccountInfo={() => navigateToScreen('account-info')}
            onHelp={() => navigateToScreen('help')}
            onPrivacy={() => navigateToScreen('privacy')}
            onTerms={() => navigateToScreen('terms')}
          />
        );
      case 'account-info':
        return (
          <AccountInfo
            user={user}
            onBack={() => setCurrentScreen('profile')}
            onUpdateUser={handleUpdateUser}
          />
        );
      case 'help':
        return <Help onBack={() => setCurrentScreen('profile')} />;
      case 'order':
        return (
          <MealOrderScreen
            onBack={() => setCurrentScreen('home')}
            onSubmitOrder={(order) => {
              const newOrder: OrderData = {
                ...order,
                id: Date.now().toString(),
                date: new Date().toISOString().split('T')[0],
                status: 'preparing'
              };
              setOrdersData([newOrder, ...ordersData]);
              setCurrentScreen('history');
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative w-full mx-auto">
      {renderScreen()}
      
      {/* Bottom Navigation - only show when logged in and not on certain screens */}
      {isLoggedIn && !['landing', 'login', 'signup', 'forgot-password', 'blog', 'blog-post', 'privacy', 'terms'].includes(currentScreen) && (
        <div className="fixed bottom-0 left-0 right-0 pb-safe z-40 bg-white border-t border-gray-100" dir="rtl">
          <div className="max-w-[430px] mx-auto px-6 py-4">
            <div className="flex items-center justify-around">
              {/* Home */}
              <button
                onClick={() => setCurrentScreen('home')}
                className="flex flex-col items-center gap-1 py-2 px-4"
              >
                <Home className={`w-6 h-6 ${currentScreen === 'home' ? 'text-[#4CAF50]' : 'text-gray-400'}`} />
                <span className={`text-xs font-semibold ${currentScreen === 'home' ? 'text-[#4CAF50]' : 'text-gray-400'}`}>
                  الرئيسية
                </span>
              </button>

              {/* Order */}
              <button
                onClick={() => setCurrentScreen('order')}
                className="flex flex-col items-center gap-1 py-2 px-4"
              >
                <UtensilsCrossed className={`w-6 h-6 ${currentScreen === 'order' ? 'text-[#4CAF50]' : 'text-gray-400'}`} />
                <span className={`text-xs font-semibold ${currentScreen === 'order' ? 'text-[#4CAF50]' : 'text-gray-400'}`}>
                  اطلب
                </span>
              </button>

              {/* History */}
              <button
                onClick={() => setCurrentScreen('history')}
                className="flex flex-col items-center gap-1 py-2 px-4"
              >
                <ShoppingBag className={`w-6 h-6 ${currentScreen === 'history' ? 'text-[#4CAF50]' : 'text-gray-400'}`} />
                <span className={`text-xs font-semibold ${currentScreen === 'history' ? 'text-[#4CAF50]' : 'text-gray-400'}`}>
                  طلباتي
                </span>
              </button>

              {/* Profile */}
              <button
                onClick={() => setCurrentScreen('profile')}
                className="flex flex-col items-center gap-1 py-2 px-4"
              >
                <User className={`w-6 h-6 ${currentScreen === 'profile' ? 'text-[#4CAF50]' : 'text-gray-400'}`} />
                <span className={`text-xs font-semibold ${currentScreen === 'profile' ? 'text-[#4CAF50]' : 'text-gray-400'}`}>
                  حسابي
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onConfirm={handleDeleteAccount}
        onCancel={() => setShowDeleteModal(false)}
      />
    </div>
  );
}