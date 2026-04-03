export interface LifeEventRecord {
  id?: string
  title: string
  description?: string
  startDate: string
  endDate?: string
  section?: string
  order?: number
}

export interface ProfileData {
  handle: string
  bio: string
  lifeEvents: LifeEventRecord[]
}
