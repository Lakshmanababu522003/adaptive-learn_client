import { LearningPathPayload } from '@/types'
import { httpClient } from '@/services/httpClient'

export interface LearningPathListResponse {
  items: LearningPathPayload[]
  totalCount: number
  page: number
  pageSize: number
  totalPages: number
}

export const learningPathApi = {
  listLearningPaths: async (page = 1, pageSize = 10): Promise<LearningPathListResponse> => {
    const response = await httpClient.get<LearningPathListResponse>('/learning-paths', {
      params: { page, pageSize },
    })
    return response.data
  },

  getLearningPathById: async (id: string): Promise<LearningPathPayload> => {
    const response = await httpClient.get<LearningPathPayload>(`/learning-paths/${id}`)
    return response.data
  },

  saveLearningPath: async (payload: LearningPathPayload): Promise<LearningPathPayload> => {
    const response = await httpClient.put<LearningPathPayload>(`/learning-paths/${payload.id}`, payload)
    return response.data
  },

  createLearningPath: async (name: string): Promise<LearningPathPayload> => {
    const response = await httpClient.post<LearningPathPayload>('/learning-paths', { name })
    return response.data
  },
}
