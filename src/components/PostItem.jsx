import React from "react";
import { useNavigate } from "react-router-dom"; // Заменили useHistory на useNavigate
import MyButton from "./UI/button/MyButton";

const PostItem = ({ post, number, remove, nodeRef }) => {
  // Инициализируем хук навигации v6
  const navigate = useNavigate();

  return (
    <div ref={nodeRef} className="post">
      <div className="post__content">
        <strong>{post.id}. {post.title}</strong>
        <div>{post.body}</div>
      </div>
      <div className="post__btns">
        {/* Вместо router.push(...) просто вызываем navigate(...) */}
        <MyButton onClick={() => navigate(`/posts/${post.id}`)}>open</MyButton>
        <MyButton onClick={() => remove(post)}>delete</MyButton>
      </div>
    </div>
  );
};

export default PostItem;
