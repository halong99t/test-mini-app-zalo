import React from 'react';
import { Page, Box, List, Icon, Switch } from 'zmp-ui';
import './settings.css';

const SettingsPage: React.FC = () => {
    const [notifications, setNotifications] = React.useState(true);
    const [darkMode, setDarkMode] = React.useState(false);
    const [autoPlay, setAutoPlay] = React.useState(true);

    return (
        <Page className="settings-page">
            {/* Header */}
            <Box className="settings-header">
                <h1 className="page-title">Cài đặt</h1>
                <p className="page-subtitle">Tùy chỉnh trải nghiệm của bạn</p>
            </Box>

            {/* General Settings */}
            <Box className="settings-group">
                <h3 className="group-title">Chung</h3>
                <List>
                    <List.Item
                        prefix={<Icon icon="zi-notif" />}
                        title="Thông báo"
                        subTitle="Nhận thông báo về đơn hàng và ưu đãi"
                        suffix={
                            <Switch
                                checked={notifications}
                                onChange={(e) => setNotifications(e.target.checked)}
                            />
                        }
                    />
                    <List.Item
                        prefix={<Icon icon="zi-moon" />}
                        title="Chế độ tối"
                        subTitle="Giao diện tối dễ nhìn hơn"
                        suffix={
                            <Switch
                                checked={darkMode}
                                onChange={(e) => setDarkMode(e.target.checked)}
                            />
                        }
                    />
                    <List.Item
                        prefix={<Icon icon="zi-play-circle" />}
                        title="Tự động phát"
                        subTitle="Tự động phát video và âm thanh"
                        suffix={
                            <Switch
                                checked={autoPlay}
                                onChange={(e) => setAutoPlay(e.target.checked)}
                            />
                        }
                    />
                </List>
            </Box>

            {/* Account Settings */}
            <Box className="settings-group">
                <h3 className="group-title">Tài khoản</h3>
                <List>
                    <List.Item
                        prefix={<Icon icon="zi-user" />}
                        title="Thông tin cá nhân"
                        suffix={<Icon icon="zi-chevron-right" />}
                    />
                    <List.Item
                        prefix={<Icon icon="zi-shield-check" />}
                        title="Bảo mật và quyền riêng tư"
                        suffix={<Icon icon="zi-chevron-right" />}
                    />
                    <List.Item
                        prefix={<Icon icon="zi-lock" />}
                        title="Đổi mật khẩu"
                        suffix={<Icon icon="zi-chevron-right" />}
                    />
                </List>
            </Box>

            {/* App Settings */}
            <Box className="settings-group">
                <h3 className="group-title">Ứng dụng</h3>
                <List>
                    <List.Item
                        prefix={<Icon icon="zi-globe" />}
                        title="Ngôn ngữ"
                        subTitle="Tiếng Việt"
                        suffix={<Icon icon="zi-chevron-right" />}
                    />
                    <List.Item
                        prefix={<Icon icon="zi-download" />}
                        title="Tải xuống"
                        subTitle="Quản lý tệp đã tải"
                        suffix={<Icon icon="zi-chevron-right" />}
                    />
                    <List.Item
                        prefix={<Icon icon="zi-storage" />}
                        title="Bộ nhớ"
                        subTitle="128 MB / 512 MB"
                        suffix={<Icon icon="zi-chevron-right" />}
                    />
                </List>
            </Box>

            {/* Support */}
            <Box className="settings-group">
                <h3 className="group-title">Hỗ trợ</h3>
                <List>
                    <List.Item
                        prefix={<Icon icon="zi-help-circle" />}
                        title="Trung tâm trợ giúp"
                        suffix={<Icon icon="zi-chevron-right" />}
                    />
                    <List.Item
                        prefix={<Icon icon="zi-chat" />}
                        title="Liên hệ hỗ trợ"
                        suffix={<Icon icon="zi-chevron-right" />}
                    />
                    <List.Item
                        prefix={<Icon icon="zi-info-circle" />}
                        title="Về chúng tôi"
                        suffix={<Icon icon="zi-chevron-right" />}
                    />
                    <List.Item
                        prefix={<Icon icon="zi-star" />}
                        title="Đánh giá ứng dụng"
                        suffix={<Icon icon="zi-chevron-right" />}
                    />
                </List>
            </Box>

            {/* Version Info */}
            <Box className="version-info">
                <p>Phiên bản 1.0.0</p>
                <p className="copyright">© 2026 Zalo Mini App</p>
            </Box>
        </Page>
    );
};

export default SettingsPage;
