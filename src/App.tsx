import React, { useState } from 'react';
import { App as ZMPApp, BottomNavigation, Icon } from 'zmp-ui';
import { RecoilRoot } from 'recoil';
import HomePage from './pages/index';
import ProfilePage from './pages/profile';
import SettingsPage from './pages/settings';
import './App.css';

// Import ZMP UI styles
import 'zmp-ui/zaui.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage />;
      case 'profile':
        return <ProfilePage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <RecoilRoot>
      <ZMPApp>
        <div className="app-container">
          <div className="app-content">
            {renderPage()}
          </div>

          <BottomNavigation
            fixed
            activeKey={activeTab}
            onChange={(key) => setActiveTab(key as string)}
          >
            <BottomNavigation.Item
              key="home"
              label="Trang chủ"
              icon={<Icon icon="zi-home" />}
              activeIcon={<Icon icon="zi-home" />}
            />
            <BottomNavigation.Item
              key="profile"
              label="Cá nhân"
              icon={<Icon icon="zi-user" />}
              activeIcon={<Icon icon="zi-user" />}
            />
            <BottomNavigation.Item
              key="settings"
              label="Cài đặt"
              icon={<Icon icon="zi-setting" />}
              activeIcon={<Icon icon="zi-setting" />}
            />
          </BottomNavigation>
        </div>
      </ZMPApp>
    </RecoilRoot>
  );
}

export default App;

