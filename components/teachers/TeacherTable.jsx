"use client"

import Link from "next/link"
import styles from "@/styles/teacher-table.module.css"

export default function TeacherTable({ teachers, onDelete }) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th className={styles.th}>รหัสอาจารย์</th>
          <th className={styles.th}>ชื่อ-นามสกุล</th>
          <th className={styles.th}>อีเมล</th>
          <th className={styles.th}>สถานะ</th>
          <th className={styles.th}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {teachers.length === 0 ? (
          <tr>
            <td colSpan="5" className={styles.empty}>ไม่พบข้อมูลอาจารย์</td>
          </tr>
        ) : (
          teachers.map((teacher) => (
            <tr key={teacher.teacher_id}>
              <td className={styles.td}>{teacher.teacher_no}</td>
              <td className={styles.td}>{teacher.prefix}{teacher.first_name_th} {teacher.last_name_th}</td>
              <td className={styles.td}>{teacher.email}</td>
              <td className={styles.td}>{teacher.status || "-"}</td>
              <td className={styles.td}>
                <div className={styles.actionGroup}>
                  <Link href={`/teachers/${teacher.teacher_id}`} className={styles.viewBtn}>ดูข้อมูล</Link>
                  <Link href={`/teachers/${teacher.teacher_id}/edit`} className={styles.editBtn}>แก้ไข</Link>
                  <button onClick={() => onDelete(teacher.teacher_id)} className={styles.deleteBtn}>ลบ</button>
                </div>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  )
}