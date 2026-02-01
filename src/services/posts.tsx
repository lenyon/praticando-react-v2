export type Post = {
  id?: number;
  title: string;
  body: string;
};

export async function fetchPosts(): Promise<Post[]> {
  const response = await fetch("http://localhost:3000/posts");
  return response.json();
}

export async function createPost(post: Post): Promise<Post> {
  const response = await fetch("http://localhost:3000/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post),
  });

  return response.json();
}
