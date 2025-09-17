import React, { useState, useEffect } from 'react';
import './App.css';

// Definição da tipagem para os objetos de post, usuário e comentário
interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

interface User {
  id: number;
  name: string;
}

interface Comment {
  id: number;
  postId: number;
  name: string;
  body: string;
}

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Buscar posts
        const postsResponse = await fetch('https://jsonplaceholder.typicode.com/posts/?userId=8');
        if (!postsResponse.ok) {
          throw new Error(`Erro ao buscar posts: ${postsResponse.status}`);
        }
        const postsData: Post[] = await postsResponse.json();
        setPosts(postsData);

        // Buscar usuários
        const usersResponse = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!usersResponse.ok) {
          throw new Error(`Erro ao buscar usuários: ${usersResponse.status}`);
        }
        const usersData: User[] = await usersResponse.json();
        setUsers(usersData);

        // Buscar comentários
        const commentsResponse = await fetch('https://jsonplaceholder.typicode.com/comments');
        if (!commentsResponse.ok) {
          throw new Error(`Erro ao buscar comentários: ${commentsResponse.status}`);
        }
        const commentsData: Comment[] = await commentsResponse.json();
        setComments(commentsData);

      } catch (e) {
        if (e instanceof Error) {
          setError(e.message);
        } else {
          setError('Erro desconhecido');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        <p className="loading-text">Carregando dados...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-screen">
        <p className="error-text">Erro: {error}</p>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="container">
        <h1 className="main-title">Blog Posts - JSONPlaceholder</h1>
        <div className="posts-grid">
          {posts.map((post) => {
            // Encontre o usuário pelo userId
            const user = users.find((user) => user.id === post.userId);
            // Encontre os comentários do post
            const postComments = comments.filter((comment) => comment.postId === post.id);

            return (
              <div key={post.id} className="post-card">
                {user && <h3 className="user-name">{user.name} diz: </h3>}
                <h2 className="post-title">{post.title}</h2>
                <p className="post-body">{post.body}</p>
                <img
                  src={`https://picsum.photos/seed/${post.id}/400/200`}
                  alt="Imagem aleatória"
                  className="post-image"
                />
                
                <div className="comments">
                  <h4>Comentários:</h4>
                  {postComments.slice(0, 2).map((comment) => (
                   <div key={comment.id} className="comment">
  <li className="comment-name"><strong>{comment.name}:</strong> <span className="comment-body">{comment.body}</span></li>
</div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
