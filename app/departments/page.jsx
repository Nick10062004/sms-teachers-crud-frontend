"use client"

import { useEffect, useState } from "react"
import ProtectedPage from "@/components/auth/ProtectedPage"
import AdminLayout from "@/components/layout/AdminLayout"
import { apiFetch } from "@/lib/api"
import styles from "@/styles/teacher-table.module.css"

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      const result = await apiFetch("/departments")
      setDepartments(result.data || [])
      setLoading(false)
    }
    fetchData()
  }, [])

  return (
    <ProtectedPage>
      <AdminLayout>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h1>ภาควิชาทั้งหมด</h1>
        </div>
        
        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>รหัสภาควิชา</th>
                <th className={styles.th}>ชื่อภาควิชา (ภาษาไทย)</th>
                <th className={styles.th}>ชื่อภาควิชา (English)</th>
              </tr>
            </thead>
            <tbody>
              {departments.length === 0 ? (
                <tr>
                  <td colSpan="3" className={styles.empty}>ไม่พบข้อมูลภาควิชา</td>
                </tr>
              ) : (
                departments.map((dept) => (
                  <tr key={dept.department_id}>
                    <td className={styles.td}>{dept.code}</td>
                    <td className={styles.td}>{dept.name_th}</td>
                    <td className={styles.td}>{dept.name_en || "-"}</td>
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
