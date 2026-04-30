import { AvailableComponentsResponse, LearningComponent } from '@/types'
import { httpClient } from '@/services/httpClient'

export const componentsApi = {
  getComponents: async (page = 1, pageSize = 5): Promise<AvailableComponentsResponse> => {
    const response = await httpClient.get<AvailableComponentsResponse>('/components', {
      params: { page, pageSize },
    })
    return response.data
  },
}
