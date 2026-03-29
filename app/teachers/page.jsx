"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import ProtectedPage from "@/components/auth/ProtectedPage"
import AdminLayout from "@/components/layout/AdminLayout"
import TeacherTable from "@/components/teachers/TeacherTable"
import { apiFetch } from "@/lib/api"
import styles from "./teachers.module.css"

export default function TeachersPage() {

  const [teachers,setTeachers] = useState([])
  const [page,setPage] = useState(1)
  const [limit] = useState(5)
  const [totalPages,setTotalPages] = useState(1)
  const [loading,setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("")

  async function loadTeachers(p, sSearch = search, sStatus = status){
    setLoading(true)
    const result = await apiFetch(`/teachers?page=${p}&limit=${limit}&search=${encodeURIComponent(sSearch)}&status=${encodeURIComponent(sStatus)}`)
    if(Array.isArray(result)){
        setTeachers(result)
        setTotalPages(1)
    }else{
        setTeachers(result.data)
        setTotalPages(result.pagination.totalPages)
    }
    setLoading(false)
  }

  useEffect(()=>{
    loadTeachers(page, search, status)
  },[page, search, status])

  async function handleDelete(id){

    const confirmDelete = window.confirm("ต้องการลบข้อมูลนี้หรือไม่")

    if(!confirmDelete) return

    await apiFetch(`/teachers/${id}`,{
      method:"DELETE"
    })

    loadTeachers(page)

  }

  return (

  <ProtectedPage>

  <AdminLayout>

  <div className={styles.header}>

    <h1>รายการอาจารย์</h1>

    <Link href="/teachers/create" className={styles.addBtn}>
      เพิ่มอาจารย์
    </Link>
  </div>

  <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
    <input 
      type="text" 
      placeholder="ค้นหาชื่อ, รหัส, อีเมล..." 
      value={search}
      onChange={(e) => { setSearch(e.target.value); setPage(1); }}
      style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', flex: 1 }}
    />
    <select 
      value={status}
      onChange={(e) => { setStatus(e.target.value); setPage(1); }}
      style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
    >
      <option value="">ทั้งหมด</option>
      <option value="active">ทำงาน</option>
      <option value="graduated">ลาออก</option>
      <option value="suspended">พักงาน</option>
    </select>
  </div>

  {loading ? (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
      <div style={{ width: '40px', height: '40px', border: '4px solid #f3f3f3', borderTop: '4px solid #3498db', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
      <style>{`
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      `}</style>
    </div>
  ):(

  <>

  <TeacherTable
    teachers={teachers}
    onDelete={handleDelete}
  />

  <div className={styles.pagination}>
    <button
      disabled={page <= 1}
      onClick={() => setPage(page - 1)}
      className={styles.pageBtn}
    >
      &laquo; ก่อนหน้า
    </button>

    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
      <button
        key={p}
        onClick={() => setPage(p)}
        className={`${styles.pageBtn} ${p === page ? styles.pageBtnActive : ''}`}
      >
        {p}
      </button>
    ))}

    <button
      disabled={page >= totalPages}
      onClick={() => setPage(page + 1)}
      className={styles.pageBtn}
    >
      ถัดไป &raquo;
    </button>
  </div>

  </>

  )}

  </AdminLayout>

  </ProtectedPage>

  )
}