import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchPosts, createPost } from "../services/posts";
import type { Post } from "../services/posts";

export function usePosts() {
  const queryClient = useQueryClient();

  const getPosts = useQuery<Post[]>({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  const mutationPosts = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  return { getPosts, mutationPosts };
}
