"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import TeacherForm from "@/components/teachers/TeacherForm"
import ProtectedPage from "@/components/auth/ProtectedPage"
import AdminLayout from "@/components/layout/AdminLayout"
import { apiFetch } from "@/lib/api"

export default function CreateTeacherPage(){
  const router = useRouter()
  const [success, setSuccess] = useState(false)

  async function handleCreate(data){
    await apiFetch("/teachers",{
      method:"POST",
      body:JSON.stringify(data)
    })

    setSuccess(true)
    setTimeout(() => {
      router.push("/teachers")
    }, 1500)
  }

  return (
    <ProtectedPage>
    <AdminLayout>

    <h1>เพิ่มอาจารย์</h1>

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
        ✅ บันทึกข้อมูลอาจารย์สำเร็จ! กำลังกลับไปหน้ารายการ...
      </div>
    )}

    <TeacherForm
      onSubmit={handleCreate}
      submitLabel="บันทึก"
    />

    </AdminLayout>
    </ProtectedPage>
  )
}