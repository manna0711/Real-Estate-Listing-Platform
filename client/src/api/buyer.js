import { useQuery } from '@tanstack/react-query';
import axios from './axios';

export const useBuyerDashboard = () =>
  useQuery({
    queryKey: ['buyerDashboard'],
    queryFn: async () => {
      const { data } = await axios.get('/buyer/dashboard');
      return data;
    },
  });