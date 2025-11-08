export interface Group {
    id: string
    name: string
  }
  
  export interface Student {
    id: string
    name: string
    groupId: string
  }
  
  export interface LateArrival {
    id: string
    studentId: string
    date: string // ISO
  }