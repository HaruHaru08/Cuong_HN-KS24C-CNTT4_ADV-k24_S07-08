import {useEffect, useState} from 'react';

const EQUIPMENT_OPTIONS = ['Máy chiếu', 'Micro', 'Bảng trắng'];
const empty = {roomId: '1', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00', equipment: []};

export default function BookingForm({initialRoomId}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({...empty, roomId: initialRoomId ? String(initialRoomId) : empty.roomId});
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/rooms').then((response) => response.json()).then(setRooms);
  }, []);

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const toggleEquipment = (item) => {
    setForm((prev) => {
      const next = prev.equipment.includes(item)
        ? prev.equipment.filter((x) => x !== item)
        : EQUIPMENT_OPTIONS.filter((x) => x === item || prev.equipment.includes(x));
      return {...prev, equipment: next};
    });
  };

  const submit = async (event) => {
    event.preventDefault();
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify(form),
    });
    const result = await response.json();
    setMessage(response.ok ? 'Đã đặt phòng' : result.error);
  };

  return (
    <form onSubmit={submit}>
      <label>Phòng <select {...field('roomId')}>{rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}</select></label>
      <label>Nội dung <input {...field('title')} /></label>
      <label>Ngày <input type="date" {...field('date')} /></label>
      <label>Từ <input type="time" {...field('startTime')} /></label>
      <label>Đến <input type="time" {...field('endTime')} /></label>
      <fieldset className="equipment-fieldset">
        <legend>Thiết bị cần chuẩn bị</legend>
        <div className="equipment-options">
          {EQUIPMENT_OPTIONS.map((item) => (
            <label key={item} className="equipment-option">
              <input
                type="checkbox"
                checked={form.equipment.includes(item)}
                onChange={() => toggleEquipment(item)}
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <button>Đặt phòng</button>
      <p>{message}</p>
    </form>
  );
}
