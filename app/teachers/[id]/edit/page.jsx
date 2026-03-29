"use client"

import { useEffect, useState, startTransition } from "react"
import { useParams, useRouter } from "next/navigation"
import ProtectedPage from "@/components/auth/ProtectedPage"
import AdminLayout from "@/components/layout/AdminLayout"
import TeacherForm from "@/components/teachers/TeacherForm"
import { apiFetch } from "@/lib/api"

export default function EditTeacherPage() {
  const { id } = useParams()
  const router = useRouter()
  const [teacher, setTeacher] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    async function fetchTeacher() {
      const res = await apiFetch(`/teachers/${id}`)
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

  async function handleUpdate(data) {
    await apiFetch(`/teachers/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
    setSuccess(true)
    setTimeout(() => {
      router.push(`/teachers/${id}`)
    }, 1500)
  }

  return (
    <ProtectedPage>
      <AdminLayout>
        <div style={{ background: "white", borderRadius: 20, padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <button
              onClick={() => router.back()}
              style={{ background: "none", border: "1px solid #e2e8f0", borderRadius: 8, padding: "8px 14px", cursor: "pointer", fontSize: 14, color: "#475569" }}
            >
              ← กลับ
            </button>
            <h1 style={{ fontSize: 24, fontWeight: 700 }}>แก้ไขข้อมูลอาจารย์</h1>
          </div>

          {success && (
            <div style={{
              background: "#ecfdf5",
              border: "1px solid #6ee7b7",
              borderRadius: "8px",
              padding: "12px 20px",
              marginBottom: "20px",
              color: "#065f46",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: "8px"
            }}>
              ✅ บันทึกข้อมูลสำเร็จ! กำลังกลับไปหน้ารายละเอียด...
            </div>
          )}
          {loading && <p style={{ color: "#94a3b8", textAlign: "center", padding: 40 }}>กำลังโหลด...</p>}
          {error && <p style={{ color: "#ef4444", textAlign: "center", padding: 40 }}>{error}</p>}

          {teacher && (
            <TeacherForm
              initialData={teacher}
              onSubmit={handleUpdate}
              submitLabel="บันทึกการแก้ไข"
            />
          )}
        </div>
      </AdminLayout>
    </ProtectedPage>
  )
}
