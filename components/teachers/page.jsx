"use client"

import { useEffect,useState } from "react"
import Link from "next/link"
import ProtectedPage from "@/components/auth/ProtectedPage"
import AdminLayout from "@/components/layout/AdminLayout"
import TeacherTable from "@/components/teachers/TeacherTable"
import Pagination from "@/components/teachers/Pagination"
import { apiFetch } from "@/lib/api"
import styles from "./teachers.module.css"

export default function TeachersPage(){

 const [teachers,setTeachers] = useState([])
 const [page,setPage] = useState(1)
 const [limit] = useState(5)
 const [totalPages,setTotalPages] = useState(1)
 const [loading,setLoading] = useState(true)

 useEffect(()=>{

  async function fetchTeachers(){

    setLoading(true)

    try{

      const result = await apiFetch(`/teachers?page=${page}&limit=${limit}`)

      setTeachers(result.data)
      setTotalPages(result.pagination.totalPages)

    }catch(err){

      console.error(err)

    }finally{

      setLoading(false)

    }

  }

  fetchTeachers()

},[page,limit])

 async function loadTeachers(p){

   setLoading(true)

   const result = await apiFetch(`/teachers?page=${p}&limit=${limit}`)

   setTeachers(result.data)
   setTotalPages(result.pagination.totalPages)

   setLoading(false)

 }

 async function handleDelete(id){

  const confirmDelete = window.confirm("ต้องการลบข้อมูลนี้หรือไม่")

  if(!confirmDelete) return

  await apiFetch(`/teachers/${id}`,{
    method:"DELETE"
  })

  loadTeachers(page)

 }

 return(

 <ProtectedPage>
 <AdminLayout>

 <div className={styles.header}>

 <h1>รายการอาจารย์</h1>

 <Link href="/teachers/create" className={styles.addBtn}>
 เพิ่มอาจารย์
 </Link>

 </div>

 {loading ? (
   <p>Loading...</p>
 ):(

 <>

 <TeacherTable
   teachers={teachers}
   onDelete={handleDelete}
 />

 <Pagination
   page={page}
   totalPages={totalPages}
   onPageChange={setPage}
 />

 </>

 )}

 </AdminLayout>
 </ProtectedPage>

 )
}