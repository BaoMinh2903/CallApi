import React from 'react'
import { Button, Form, Modal } from 'react-bootstrap'

export default function FormModal ({ show, onClose, onSubmit, form, setForm, editing }) {
  const handleChange = e => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  return (
    <Modal show={show} onHide={onClose}>
      <Modal.Header closeButton>
        <Modal.Title>{editing ? 'Cập nhật nhân viên' : 'Thêm nhân viên'}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form className='d-grid gap-3'>
          <Form.Control name='fullName' value={form.fullName} placeholder='Họ và tên' onChange={handleChange} />
          <Form.Control name='address' value={form.address} placeholder='Địa chỉ' onChange={handleChange} />
          <Form.Control name='phone' value={form.phone} placeholder='Số điện thoại' onChange={handleChange} />
          <Form.Check 
            name='status' 
            type='checkbox' 
            label='Trạng thái hoạt động' 
            checked={form.status} 
            onChange={(e) => setForm(prev => ({ ...prev, status: e.target.checked }))} 
          />
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant='secondary' onClick={onClose}>Hủy</Button>
        <Button onClick={onSubmit}>{editing ? 'Cập nhật' : 'Thêm'}</Button>
      </Modal.Footer>
    </Modal>
  )
}
