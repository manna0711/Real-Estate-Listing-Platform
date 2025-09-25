import { useQuery } from '@tanstack/react-query';
import axios from './axios';

export const useAgents = () =>
  useQuery({
    queryKey: ['agentsInfo'],
    queryFn: async () => {
      const { data } = await axios.get('/agents');
      return data;
    },
  });
