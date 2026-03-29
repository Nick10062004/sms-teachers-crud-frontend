"use client"

import { useEffect, useState } from "react"
import ProtectedPage from "@/components/auth/ProtectedPage"
import AdminLayout from "@/components/layout/AdminLayout"
import { apiFetch } from "@/lib/api"
import styles from "@/styles/teacher-table.module.css"

export default function CoursesPage() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      setError("")
      try {
        const result = await apiFetch("/courses")
        if (Array.isArray(result)) {
          setCourses(result)
        } else if (result?.data) {
          setCourses(result.data)
        } else {
          setCourses([])
        }
      } catch (err) {
        setError(err.message || "เกิดข้อผิดพลาดในการโหลดข้อมูล")
      }
      setLoading(false)
    }
    fetchData()
  }, [])

  return (
    <ProtectedPage>
      <AdminLayout>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h1>รายวิชาทั้งหมด</h1>
        </div>
        
        {loading ? (
          <p>กำลังโหลด...</p>
        ) : error ? (
          <p style={{ color: 'red', padding: '20px' }}>{error}</p>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>รหัสวิชา</th>
                <th className={styles.th}>ชื่อวิชา (ภาษาไทย)</th>
                <th className={styles.th}>หน่วยกิต</th>
              </tr>
            </thead>
            <tbody>
              {courses.length === 0 ? (
                <tr>
                  <td colSpan="3" className={styles.empty}>ไม่พบข้อมูลรายวิชา</td>
                </tr>
              ) : (
                courses.map((course) => (
                  <tr key={course.course_id}>
                    <td className={styles.td}>{course.course_code}</td>
                    <td className={styles.td}>{course.course_name_th}</td>
                    <td className={styles.td}>{course.credit}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </AdminLayout>
    </ProtectedPage>
  )
}
