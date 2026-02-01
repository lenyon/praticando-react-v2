import { Button } from "./components/ui/button";
import { usePosts } from "./hooks/usePosts";
import type { Post } from "./services/posts";

function App() {
  const { getPosts, mutationPosts } = usePosts();

  const posts = getPosts.data || [];

  const createPost = () =>
    mutationPosts.mutate({
      title: "Post teste",
      body: "texto de corpo",
    });

  return (
    <div className="h-screen w-full flex justify-center items-center">
      <div className="flex flex-col gap-2">
        <h1>Praticando React V.2</h1>
        <Button onClick={createPost}>Adicionar Posts</Button>
        {posts.map((post: Post) => (
          <ul key={post.id}>
            <li>{post.title}</li>
            <li>{post.body}</li>
          </ul>
        ))}
      </div>
    </div>
  );
}

export default App;
