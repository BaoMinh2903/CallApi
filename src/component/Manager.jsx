import React, { useEffect, useMemo, useState } from 'react'
import { Button, Dropdown } from 'react-bootstrap'
import DataTable from './Table'
import FormModal from './FormModal'
import ConfirmDeleteModal from './ConfirmDeleteModal'
import { createLoan, deleteLoan, fetchLoans, patchLoan, updateLoan } from './services/loanApi'

const emptyRecord = { fullName: '', address: '', phone: '', status: true }

export default function Manager () {
  const [records, setRecords] = useState([])
  const [filter, setFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyRecord)
  const [confirm, setConfirm] = useState({ open: false, id: null })

  useEffect(() => { fetchLoans().then(setRecords) }, [])

  const visible = useMemo(() => {
    if (filter === 'all') return records
    return records.filter(r => {
      switch (filter) {
        case 'active':
          return r.status === true
        case 'inactive':
          return r.status === false
        default:
          return true
      }
    })
  }, [records, filter])

  const openAdd = () => { setEditing(null); setForm(emptyRecord); setShowForm(true) }
  const openEdit = rec => { setEditing(rec); setForm({ fullName: rec.fullName, address: rec.address, phone: rec.phone, status: rec.status }); setShowForm(true) }

  const validate = () => {
    const { fullName, address, phone } = form
    if (!fullName || !address || !phone) return 'Vui lòng nhập đầy đủ trường.'
    return ''
  }

  const submitForm = async () => {
    const err = validate(); if (err) return alert(err)
    try {
      if (editing) {
        const updated = await updateLoan(editing.id, { ...editing, ...form })
        setRecords(prev => prev.map(r => (r.id === updated.id ? updated : r)))
      } else {
        const created = await createLoan(form)
        setRecords(prev => [...prev, created])
      }
      setShowForm(false)
    } catch (error) {
      console.error('Error saving data:', error)
      alert('Không thể lưu dữ liệu. Vui lòng thử lại.')
    }
  }

  const askDelete = id => setConfirm({ open: true, id })
  const doDelete = async () => { const id = confirm.id; await deleteLoan(id); setRecords(prev => prev.filter(r => r.id !== id)); setConfirm({ open: false, id: null }) }
  const changeStatus = async (rec, status) => { 
    try {
      const updated = await patchLoan(rec.id, { status })
      setRecords(prev => prev.map(r => (r.id === updated.id ? updated : r)))
    } catch (error) {
      console.error('Error changing status:', error)
      alert('Không thể thay đổi trạng thái. Vui lòng thử lại.')
    }
  }

  return (
    <div className='container py-4'>
      <div className='d-flex gap-2 justify-content-end mb-3'>
        <Dropdown>
          <Dropdown.Toggle variant='outline-secondary' id='filter'>Lọc theo trạng thái</Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item onClick={() => setFilter('all')}>Tất cả</Dropdown.Item>
            <Dropdown.Item onClick={() => setFilter('active')}>Hoạt động</Dropdown.Item>
            <Dropdown.Item onClick={() => setFilter('inactive')}>Không hoạt động</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
        <Button onClick={openAdd}>Thêm nhân viên</Button>
      </div>

      <DataTable rows={visible} onEdit={openEdit} onDelete={askDelete} onChangeStatus={changeStatus} />

      <FormModal show={showForm} onClose={() => setShowForm(false)} onSubmit={submitForm} form={form} setForm={setForm} editing={editing} />

      <ConfirmDeleteModal open={confirm.open} onCancel={() => setConfirm({ open: false, id: null })} onConfirm={doDelete} />
    </div>
  )
}
