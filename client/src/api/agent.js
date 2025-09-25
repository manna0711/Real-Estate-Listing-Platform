import { useQuery } from '@tanstack/react-query';
import axios from './axios';

export const useAgentProperties = () =>
  useQuery({
    queryKey: ['agentProperties'],
    queryFn: async () => {
      const { data } = await axios.get('/agent/dashboard');
      return data.properties;
    },
  });

export const markPropertyAsSold = async (propertyId, buyerId) => {
  return axios.post(`/agent/confirm/${propertyId}`, { buyerId, status: 'sold' });
};