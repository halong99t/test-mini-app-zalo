import React, { useEffect, useState } from 'react';
import { Page, Box, Text, Avatar, List, Button, Icon } from 'zmp-ui';
import { getUserInfo, openShareSheet } from 'zmp-sdk';
import './profile.css';

const ProfilePage: React.FC = () => {
    const [userInfo, setUserInfo] = useState<any>(null);

    useEffect(() => {
        getUserInfo({
            success: (data) => {
                setUserInfo(data.userInfo);
            },
            fail: (error) => {
                console.log('Failed to get user info:', error);
            }
        });
    }, []);

    const handleShare = () => {
        openShareSheet({
            type: 'zmp',
            data: {
                title: 'Zalo Mini App',
                description: 'Trải nghiệm dịch vụ tiện lợi ngay trên Zalo',
                thumbnail: 'https://via.placeholder.com/200',
            }
        });
    };

    return (
        <Page className="profile-page">
            {/* Profile Header */}
            <Box className="profile-header gradient-zalo">
                <div className="profile-info fade-in">
                    {userInfo ? (
                        <>
                            <Avatar
                                src={userInfo.avatar}
                                size={80}
                                className="profile-avatar"
                            />
                            <h2 className="profile-name">{userInfo.name}</h2>
                            <p className="profile-id">ID: {userInfo.id}</p>
                        </>
                    ) : (
                        <>
                            <div className="avatar-skeleton"></div>
                            <div className="name-skeleton"></div>
                        </>
                    )}
                </div>
            </Box>

            {/* Stats Section */}
            <Box className="stats-section">
                <div className="stats-grid">
                    <div className="stat-card card">
                        <div className="stat-icon">🎯</div>
                        <div className="stat-value">12</div>
                        <div className="stat-label">Đơn hàng</div>
                    </div>
                    <div className="stat-card card">
                        <div className="stat-icon">⭐</div>
                        <div className="stat-value">850</div>
                        <div className="stat-label">Điểm thưởng</div>
                    </div>
                    <div className="stat-card card">
                        <div className="stat-icon">🎁</div>
                        <div className="stat-value">5</div>
                        <div className="stat-label">Ưu đãi</div>
                    </div>
                </div>
            </Box>

            {/* Menu Section */}
            <Box className="menu-section">
                <List>
                    <List.Item
                        prefix={<Icon icon="zi-user" />}
                        title="Thông tin cá nhân"
                        suffix={<Icon icon="zi-chevron-right" />}
                    />
                    <List.Item
                        prefix={<Icon icon="zi-clock-1" />}
                        title="Lịch sử đơn hàng"
                        suffix={<Icon icon="zi-chevron-right" />}
                    />
                    <List.Item
                        prefix={<Icon icon="zi-heart" />}
                        title="Yêu thích"
                        suffix={<Icon icon="zi-chevron-right" />}
                    />
                    <List.Item
                        prefix={<Icon icon="zi-location" />}
                        title="Địa chỉ giao hàng"
                        suffix={<Icon icon="zi-chevron-right" />}
                    />
                    <List.Item
                        prefix={<Icon icon="zi-star" />}
                        title="Đánh giá của tôi"
                        suffix={<Icon icon="zi-chevron-right" />}
                    />
                </List>
            </Box>

            {/* Settings Section */}
            <Box className="settings-section">
                <h3 className="section-subtitle">Cài đặt</h3>
                <List>
                    <List.Item
                        prefix={<Icon icon="zi-notif" />}
                        title="Thông báo"
                        suffix={<Icon icon="zi-chevron-right" />}
                    />
                    <List.Item
                        prefix={<Icon icon="zi-shield-check" />}
                        title="Bảo mật"
                        suffix={<Icon icon="zi-chevron-right" />}
                    />
                    <List.Item
                        prefix={<Icon icon="zi-setting" />}
                        title="Cài đặt chung"
                        suffix={<Icon icon="zi-chevron-right" />}
                    />
                </List>
            </Box>

            {/* Action Buttons */}
            <Box className="action-section">
                <Button
                    fullWidth
                    className="btn-secondary"
                    onClick={handleShare}
                >
                    <Icon icon="zi-share" />
                    Chia sẻ với bạn bè
                </Button>
                <Button
                    fullWidth
                    className="btn-outline"
                >
                    <Icon icon="zi-help-circle" />
                    Trợ giúp
                </Button>
            </Box>
        </Page>
    );
};

export default ProfilePage;
