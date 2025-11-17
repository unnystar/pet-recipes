import React, { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Breadcrumb, Button, Card, List, Tag, Input, Empty } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { recipes } from "../data/recipes.js";
import styles from "./RecipeDetailPage.module.css";

const { TextArea } = Input;

function RecipeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const recipe = useMemo(() => recipes.find((r) => r.id === id), [id]);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([
    {
      id: 1,
      author: "小柴的主人",
      content: "按这个配方做了一次，小柴非常爱吃！"
    }
  ]);

  if (!recipe) {
    return <Empty description="找不到对应的食谱" />;
  }

  const petTypeColor = () => {
    if (recipe.petType === "狗狗") return "geekblue";
    if (recipe.petType === "猫咪") return "magenta";
    return "green";
  };

  const handleSubmit = () => {
    if (!comment.trim()) return;
    setComments((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        author: "匿名宠物主人",
        content: comment.trim()
      }
    ]);
    setComment("");
  };

  return (
    <div className={styles.container}>
      <Breadcrumb
        items={[
          { title: "首页", onClick: () => navigate("/") },
          { title: recipe.title }
        ]}
      />

      <Button
        type="link"
        icon={<ArrowLeftOutlined />}
        onClick={() => navigate(-1)}
        className={styles.back}
      >
        返回
      </Button>

      <Card className={styles.card}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>{recipe.title}</h1>
            <Tag color={petTypeColor()}>{recipe.petType}</Tag>
          </div>
        </div>

        <img src={recipe.cover} alt={recipe.title} className={styles.cover} />

        <section className={styles.section}>
          <h2>食材准备</h2>
          <List
            dataSource={recipe.ingredients}
            renderItem={(item) => <List.Item>{item}</List.Item>}
            bordered
          />
        </section>

        <section className={styles.section}>
          <h2>制作步骤</h2>
          <ol className={styles.steps}>
            {recipe.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </section>

        <section className={styles.section}>
          <h2>注意事项</h2>
          <p className={styles.tips}>{recipe.tips}</p>
        </section>
      </Card>

      <Card title="宠物主人交流区" className={styles.commentsCard}>
        <List
          locale={{ emptyText: "还没有评论，快来抢沙发吧～" }}
          dataSource={comments}
          renderItem={(item) => (
            <List.Item>
              <List.Item.Meta title={item.author} description={item.content} />
            </List.Item>
          )}
        />
        <div className={styles.commentForm}>
          <TextArea
            rows={3}
            placeholder="分享一下你家宠物的用餐体验吧～"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <Button type="primary" onClick={handleSubmit}>
            提交评论
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default RecipeDetailPage;


