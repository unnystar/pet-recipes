import React from "react";
import { Card, Avatar, Tabs, Button, Empty } from "antd";
import { UserOutlined } from "@ant-design/icons";
import styles from "./ProfilePage.module.css";

const { TabPane } = Tabs;

function ProfilePage() {
  return (
    <div className={styles.container}>
      <Card>
        <div className={styles.header}>
          <Avatar size={72} icon={<UserOutlined />} />
          <div className={styles.info}>
            <h2 className={styles.name}>未登录用户</h2>
            <p className={styles.desc}>登录后可同步你的食谱、收藏与评论</p>
            <Button type="primary">登录 / 注册（占位）</Button>
          </div>
        </div>

        <Tabs defaultActiveKey="recipes" className={styles.tabs}>
          <TabPane tab="我发布的食谱" key="recipes">
            <Empty description="暂时还没有发布任何食谱" />
          </TabPane>
          <TabPane tab="我的收藏" key="favorites">
            <Empty description="还没有收藏任何食谱" />
          </TabPane>
          <TabPane tab="我的评论" key="comments">
            <Empty description="还没有发表任何评论" />
          </TabPane>
        </Tabs>
      </Card>
    </div>
  );
}

export default ProfilePage;


