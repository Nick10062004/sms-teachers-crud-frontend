"use client"

import { useEffect, useState, startTransition } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import ProtectedPage from "@/components/auth/ProtectedPage"
import AdminLayout from "@/components/layout/AdminLayout"
import { apiFetch } from "@/lib/api"
import styles from "./teacher-detail.module.css"

export default function TeacherDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [teacher, setTeacher] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    async function fetchTeacher() {
      const res = await apiFetch(`/teachers/${id}`).catch((err) => { throw err })
      startTransition(() => {
        setTeacher(res.data)
        setLoading(false)
      })
    }
    fetchTeacher().catch((err) => {
      startTransition(() => {
        setError(err.message || "ไม่พบข้อมูลอาจารย์")
        setLoading(false)
      })
    })
  }, [id])

  function Row({ label, value }) {
    return (
      <div className={styles.row}>
        <span className={styles.label}>{label}</span>
        <span className={styles.value}>{value || "-"}</span>
      </div>
    )
  }

  return (
    <ProtectedPage>
      <AdminLayout>
        <div className={styles.wrapper}>

          <div className={styles.topBar}>
            <button onClick={() => router.back()} className={styles.backBtn}>← กลับ</button>
            {teacher && (
              <Link href={`/teachers/${id}/edit`} className={styles.editBtn}>แก้ไขข้อมูล</Link>
            )}
          </div>

          {loading && <p className={styles.loading}>กำลังโหลด...</p>}
          {error && <p className={styles.error}>{error}</p>}

          {teacher && (
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.avatar}>
                  {teacher.first_name_th?.[0] || "?"}
                </div>
                <div>
                  <h1 className={styles.name}>
                    {teacher.prefix}{teacher.first_name_th} {teacher.last_name_th}
                  </h1>
                  {teacher.first_name_en && (
                    <p className={styles.nameEn}>{teacher.first_name_en} {teacher.last_name_en}</p>
                  )}
                  <span className={`${styles.badge} ${styles[teacher.status]}`}>{teacher.status}</span>
                </div>
              </div>

              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>ข้อมูลทั่วไป</h2>
                <Row label="รหัสอาจารย์" value={teacher.teacher_no} />
                <Row label="เลขบัตรประชาชน" value={teacher.citizen_id} />
                <Row label="เพศ" value={teacher.gender} />
                <Row label="วันเกิด" value={teacher.date_of_birth ? new Date(teacher.date_of_birth).toLocaleDateString("th-TH") : null} />
              </div>

              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>ช่องทางติดต่อ</h2>
                <Row label="อีเมล" value={teacher.email} />
                <Row label="เบอร์โทรศัพท์" value={teacher.phone} />
              </div>

              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>ข้อมูลการลงทะเบียน</h2>
                <Row label="วันที่เพิ่มข้อมูล" value={teacher.created_at ? new Date(teacher.created_at).toLocaleString("th-TH") : null} />
              </div>
            </div>
          )}

        </div>
      </AdminLayout>
    </ProtectedPage>
  )
}
