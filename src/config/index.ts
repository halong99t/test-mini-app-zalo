// Zalo Mini App Environment Configuration

// App Configuration
export const APP_CONFIG = {
    appId: process.env.VITE_ZALO_APP_ID || 'YOUR_ZALO_APP_ID',
    appName: 'My Zalo Mini App',
    version: '1.0.0',
    oaId: process.env.VITE_ZALO_OA_ID || 'YOUR_OA_ID',
};

// API Configuration
export const API_CONFIG = {
    baseUrl: process.env.VITE_API_BASE_URL || 'https://api.example.com',
    timeout: 30000,
};

// Feature Flags
export const FEATURES = {
    enableChat: true,
    enablePayment: false,
    enableLocation: true,
    enableCamera: true,
    enableShare: true,
};

// Zalo SDK Configuration
export const ZALO_SDK_CONFIG = {
    // User Info
    getUserInfo: {
        autoRequest: true,
        avatarSize: 240,
    },

    // Phone Number
    getPhoneNumber: {
        success: (data: any) => {
            console.log('Phone number:', data);
        },
        fail: (error: any) => {
            console.error('Failed to get phone number:', error);
        },
    },

    // Location
    getLocation: {
        success: (data: any) => {
            console.log('Location:', data);
        },
        fail: (error: any) => {
            console.error('Failed to get location:', error);
        },
    },
};

// Theme Configuration
export const THEME_CONFIG = {
    primaryColor: '#0068FF',
    secondaryColor: '#0052CC',
    backgroundColor: '#F5F7FA',
    textColor: '#1A1A1A',
};

export default {
    APP_CONFIG,
    API_CONFIG,
    FEATURES,
    ZALO_SDK_CONFIG,
    THEME_CONFIG,
};
