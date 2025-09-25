import React from 'react'
import { Button, Modal } from 'react-bootstrap'

export default function ConfirmDeleteModal ({ open, onCancel, onConfirm }) {
  return (
    <Modal show={open} onHide={onCancel} centered>
      <Modal.Header closeButton>
        <Modal.Title>Xác nhận xóa</Modal.Title>
      </Modal.Header>
      <Modal.Body>Bạn có chắc muốn xóa bản ghi này?</Modal.Body>
      <Modal.Footer>
        <Button variant='secondary' onClick={onCancel}>Hủy</Button>
        <Button variant='danger' onClick={onConfirm}>Xóa</Button>
      </Modal.Footer>
    </Modal>
  )
}


