import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, Row, Col, Tag } from "antd";
import { recipes } from "../data/recipes.js";
import styles from "./HomePage.module.css";

const { Meta } = Card;

function HomePage() {
  const navigate = useNavigate();

  const handleClick = (id) => {
    navigate(`/recipe/${id}`);
  };

  const petTypeColor = (petType) => {
    if (petType === "狗狗") return "geekblue";
    if (petType === "猫咪") return "magenta";
    return "green";
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>今日推荐食谱</h1>
      <p className={styles.subtitle}>为你的宠物精选健康、安全又美味的家常食谱</p>
      <Row gutter={[24, 24]}>
        {recipes.map((recipe) => (
          <Col xs={24} sm={12} md={8} key={recipe.id}>
            <Card
              hoverable
              cover={<img alt={recipe.title} src={recipe.cover} className={styles.cover} />}
              onClick={() => handleClick(recipe.id)}
            >
              <Meta
                title={
                  <div className={styles.cardHeader}>
                    <span>{recipe.title}</span>
                    <Tag color={petTypeColor(recipe.petType)}>{recipe.petType}</Tag>
                  </div>
                }
                description={recipe.description}
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default HomePage;


