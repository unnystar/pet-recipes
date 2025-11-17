import React from "react";
import { Card, Form, Input, Select, Button, message } from "antd";
import styles from "./CustomServicePage.module.css";

const { Option } = Select;

function CustomServicePage() {
  const [form] = Form.useForm();

  const onFinish = () => {
    message.info("定制功能开发中，敬请期待！");
  };

  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <h1 className={styles.title}>专属宠物食谱定制</h1>
        <p className={styles.subtitle}>
          根据宠物的品种、年龄、体重和健康状况，为 TA 定制更合适的每日食谱方案。
        </p>

        <Form
          form={form}
          layout="vertical"
          className={styles.form}
          onFinish={onFinish}
        >
          <Form.Item label="宠物类型" name="petType" rules={[{ required: true, message: "请选择宠物类型" }]}>
            <Select placeholder="请选择宠物类型">
              <Option value="dog">狗</Option>
              <Option value="cat">猫</Option>
              <Option value="other">其他</Option>
            </Select>
          </Form.Item>

          <Form.Item label="宠物年龄" name="age">
            <Input placeholder="例如：2 岁" />
          </Form.Item>

          <Form.Item label="宠物体重" name="weight">
            <Input placeholder="例如：5 kg" />
          </Form.Item>

          <Form.Item label="特殊备注" name="note">
            <Input.TextArea
              rows={3}
              placeholder="是否有过敏史、疾病史或特殊喂养需求等"
            />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              开始定制（示意）
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}

export default CustomServicePage;


