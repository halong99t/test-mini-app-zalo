import React, { useEffect, useState } from 'react';
import { Page, Box, Text, Button, Icon } from 'zmp-ui';
import { getUserInfo, openChat, openPhone } from 'zmp-sdk';
import { APP_CONFIG } from '../config';
import './index.css';

const HomePage: React.FC = () => {
    const [userInfo, setUserInfo] = useState<any>(null);

    useEffect(() => {
        // Get user info from Zalo
        getUserInfo({
            success: (data) => {
                setUserInfo(data.userInfo);
            },
            fail: (error) => {
                console.log('Failed to get user info:', error);
            }
        });
    }, []);

    const handleContactSupport = () => {
        openChat({
            type: 'oa',
            id: APP_CONFIG.oaId,
            message: 'Xin chào! Tôi cần hỗ trợ.',
        });
    };

    return (
        <Page className="home-page">
            {/* Hero Section */}
            <Box className="hero-section gradient-zalo">
                <div className="hero-content">
                    <div className="glass hero-card fade-in">
                        <h1 className="hero-title">
                            Chào mừng đến với<br />
                            <span className="highlight">Zalo Mini App</span>
                        </h1>
                        <p className="hero-subtitle">
                            Trải nghiệm dịch vụ tiện lợi ngay trên Zalo
                        </p>
                        {userInfo && (
                            <div className="user-greeting">
                                <img
                                    src={userInfo.avatar}
                                    alt={userInfo.name}
                                    className="user-avatar"
                                />
                                <span>Xin chào, {userInfo.name}!</span>
                            </div>
                        )}
                    </div>
                </div>
            </Box>

            {/* Features Section */}
            <Box className="features-section">
                <h2 className="section-title">Tính năng nổi bật</h2>
                <div className="features-grid">
                    <div className="feature-card card slide-in-right">
                        <div className="feature-icon">
                            <Icon icon="zi-star" size={32} />
                        </div>
                        <h3>Dễ sử dụng</h3>
                        <p>Giao diện thân thiện, dễ dàng thao tác</p>
                    </div>

                    <div className="feature-card card slide-in-right" style={{ animationDelay: '0.1s' }}>
                        <div className="feature-icon">
                            <Icon icon="zi-clock-1" size={32} />
                        </div>
                        <h3>Nhanh chóng</h3>
                        <p>Xử lý giao dịch trong tích tắc</p>
                    </div>

                    <div className="feature-card card slide-in-right" style={{ animationDelay: '0.2s' }}>
                        <div className="feature-icon">
                            <Icon icon="zi-shield-check" size={32} />
                        </div>
                        <h3>An toàn</h3>
                        <p>Bảo mật thông tin tuyệt đối</p>
                    </div>

                    <div className="feature-card card slide-in-right" style={{ animationDelay: '0.3s' }}>
                        <div className="feature-icon">
                            <Icon icon="zi-heart" size={32} />
                        </div>
                        <h3>Hỗ trợ 24/7</h3>
                        <p>Luôn sẵn sàng phục vụ bạn</p>
                    </div>
                </div>
            </Box>

            {/* Services Section */}
            <Box className="services-section">
                <h2 className="section-title">Dịch vụ của chúng tôi</h2>
                <div className="services-list">
                    <div className="service-item card">
                        <div className="service-content">
                            <div className="service-icon">🛍️</div>
                            <div className="service-info">
                                <h3>Mua sắm</h3>
                                <p>Hàng ngàn sản phẩm chất lượng</p>
                            </div>
                        </div>
                        <Button size="small" className="btn-primary">
                            Khám phá
                        </Button>
                    </div>

                    <div className="service-item card">
                        <div className="service-content">
                            <div className="service-icon">🍔</div>
                            <div className="service-info">
                                <h3>Đặt đồ ăn</h3>
                                <p>Giao hàng nhanh chóng</p>
                            </div>
                        </div>
                        <Button size="small" className="btn-primary">
                            Đặt ngay
                        </Button>
                    </div>

                    <div className="service-item card">
                        <div className="service-content">
                            <div className="service-icon">📅</div>
                            <div className="service-info">
                                <h3>Đặt lịch</h3>
                                <p>Quản lý lịch hẹn dễ dàng</p>
                            </div>
                        </div>
                        <Button size="small" className="btn-primary">
                            Xem thêm
                        </Button>
                    </div>
                </div>
            </Box>

            {/* CTA Section */}
            <Box className="cta-section">
                <div className="cta-card card">
                    <h2>Cần hỗ trợ?</h2>
                    <p>Đội ngũ của chúng tôi luôn sẵn sàng giúp đỡ bạn</p>
                    <div className="cta-buttons">
                        <Button
                            className="btn-primary"
                            onClick={handleContactSupport}
                        >
                            <Icon icon="zi-chat" />
                            Chat ngay
                        </Button>
                        <Button className="btn-secondary">
                            <Icon icon="zi-call" />
                            Gọi điện
                        </Button>
                    </div>
                </div>
            </Box>
        </Page>
    );
};

export default HomePage;
