import React from "react";
import { Layout as AntLayout, Menu } from "antd";
import {
  HomeOutlined,
  CustomerServiceOutlined,
  UserOutlined
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";
import styles from "./Layout.module.css";

const { Header, Content } = AntLayout;

const items = [
  {
    key: "/",
    icon: <HomeOutlined />,
    label: "首页"
  },
  {
    key: "/custom",
    icon: <CustomerServiceOutlined />,
    label: "定制服务"
  },
  {
    key: "/profile",
    icon: <UserOutlined />,
    label: "我"
  }
];

function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const onMenuClick = (e) => {
    navigate(e.key);
  };

  return (
    <AntLayout className={styles.layout}>
      <Header className={styles.header}>
        <div className={styles.logo}>宠物食谱大全</div>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname === "/" ? "/" : location.pathname]}
          items={items}
          onClick={onMenuClick}
        />
      </Header>
      <Content className={styles.content}>{children}</Content>
    </AntLayout>
  );
}

export default Layout;


