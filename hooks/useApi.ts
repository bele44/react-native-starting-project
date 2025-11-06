import api from '@/lib/api';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

// Types
interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface CreatePostData {
  title: string;
  body: string;
  userId: number;
}

// Example: Fetch posts
export const usePosts = () => {
  return useQuery({
    queryKey: ['posts'],
    queryFn: async () => {
      const { data } = await api.get<Post[]>('/posts');
      return data;
    },
  });
};

// Example: Fetch single post
export const usePost = (postId: number) => {
  return useQuery({
    queryKey: ['post', postId],
    queryFn: async () => {
      const { data } = await api.get<Post>(`/posts/${postId}`);
      return data;
    },
    enabled: !!postId, // Only fetch if postId is provided
  });
};

// Example: Create post mutation
export const useCreatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newPost: CreatePostData) => {
      const { data } = await api.post<Post>('/posts', newPost);
      return data;
    },
    onSuccess: () => {
      // Invalidate and refetch posts
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
};


// Example: Update post mutation
export const useUpdatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...updateData }: Partial<Post> & { id: number }) => {
      const { data } = await api.put<Post>(`/posts/${id}`, updateData);
      return data;
    },
    onSuccess: (data) => {
      // Invalidate both posts list and individual post
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      queryClient.invalidateQueries({ queryKey: ['post', data.id] });
    },
  });
};

// Example: Delete post mutation
export const useDeletePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (postId: number) => {
      await api.delete(`/posts/${postId}`);
      return postId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
};

