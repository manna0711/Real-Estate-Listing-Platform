import axios from './axios';
import { useQuery } from '@tanstack/react-query';

export const useAgents = () =>
  useQuery({
    queryKey: ['agents'],
    queryFn: async () => {
      const { data } = await axios.get('/agents');
      return data;
    },
  });
