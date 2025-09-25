import React from 'react'
import { Badge, Button, Dropdown, Table } from 'react-bootstrap'

const StatusPill = ({ value }) => (
  <Badge bg={value === true ? 'success' : 'warning'}>{value === true ? 'Hoạt động' : 'Không hoạt động'}</Badge>
)

export default function DataTable ({ rows, onEdit, onDelete, onChangeStatus }) {
  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th>STT</th>
          <th>Họ tên</th>
          <th>Địa chỉ</th>
          <th>Số điện thoại</th>
          <th>Trạng thái</th>
          <th>Chức năng</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, idx) => (
          <tr key={r.id}>
            <td>{idx + 1}</td>
            <td>{r.fullName}</td>
            <td>{r.address}</td>
            <td>{r.phone}</td>
            <td>
              <Dropdown>
                <Dropdown.Toggle size='sm' variant={r.status === true ? 'success' : 'warning'}>
                  <StatusPill value={r.status} />
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item onClick={() => onChangeStatus(r, true)}>Hoạt động</Dropdown.Item>
                  <Dropdown.Item onClick={() => onChangeStatus(r, false)}>Không hoạt động</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </td>
            <td className='d-flex gap-2'>
              <Button size='sm' variant='warning' onClick={() => onEdit(r)}>Sửa</Button>
              <Button size='sm' variant='danger' onClick={() => onDelete(r.id)}>Xóa</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}
