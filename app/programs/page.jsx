"use client"

import { useEffect, useState } from "react"
import ProtectedPage from "@/components/auth/ProtectedPage"
import AdminLayout from "@/components/layout/AdminLayout"
import { apiFetch } from "@/lib/api"
import styles from "@/styles/teacher-table.module.css"

export default function ProgramsPage() {
  const [programs, setPrograms] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      const result = await apiFetch("/programs")
      setPrograms(result.data || [])
      setLoading(false)
    }
    fetchData()
  }, [])

  return (
    <ProtectedPage>
      <AdminLayout>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h1>หลักสูตรทั้งหมด</h1>
        </div>
        
        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>รหัสหลักสูตร</th>
                <th className={styles.th}>ชื่อหลักสูตร (ภาษาไทย)</th>
                <th className={styles.th}>ระดับการศึกษา</th>
              </tr>
            </thead>
            <tbody>
              {programs.length === 0 ? (
                <tr>
                  <td colSpan="3" className={styles.empty}>ไม่พบข้อมูลหลักสูตร</td>
                </tr>
              ) : (
                programs.map((prog) => (
                  <tr key={prog.program_id}>
                    <td className={styles.td}>{prog.code}</td>
                    <td className={styles.td}>{prog.name_th}</td>
                    <td className={styles.td}>{prog.level}</td>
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
