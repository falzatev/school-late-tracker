import Dexie, { type Table } from 'dexie'
import type { Group, Student, LateArrival } from '../types'

class SchoolDB extends Dexie {
  groups!: Table<Group, string>
  students!: Table<Student, string>
  lateArrivals!: Table<LateArrival, string>

  constructor() {
    super("SchoolLateTrackerDB")
    this.version(1).stores({
      groups: 'id,name',
      students: 'id,name,groupId',
      lateArrivals: 'id,studentId,date'
    })
  }
}

export const db = new SchoolDB()