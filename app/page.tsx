import { CalendarDays, CheckSquare, Clock3, FileText, LayoutDashboard, ListTodo, Mic2, Plus, Settings2, Users } from 'lucide-react';

const nav = [
  { label: 'ภาพรวมวันนี้', icon: LayoutDashboard, active: true },
  { label: 'ปฏิทิน', icon: CalendarDays },
  { label: 'การประชุม', icon: Users },
  { label: 'งานของฉัน', icon: CheckSquare },
  { label: 'บันทึก', icon: FileText },
  { label: 'สถิติ', icon: Clock3 },
  { label: 'ตั้งค่า', icon: Settings2 },
];

export default function Home() {
  return <main className="shell">
    <header className="topbar"><div className="brand"><div className="brandmark">F</div><div>FELT-iT <span className="muted" style={{fontWeight:400}}>LIFE ASSISTANT</span></div></div><button className="quickbtn"><Plus size={16} style={{verticalAlign:'middle',marginRight:6}}/> เพิ่มรายการ</button></header>
    <div className="layout">
      <aside className="sidebar">{nav.map(({label,icon:Icon,active})=><div className={`navitem ${active?'active':''}`} key={label}><Icon size={17}/>{label}</div>)}</aside>
      <section className="main">
        <div className="welcome"><div><div className="muted" style={{fontSize:13}}>วันของคุณเริ่มต้นที่นี่</div><h1>สวัสดีครับ 👋</h1><div className="muted">จัดการทุกเรื่องสำคัญของคุณได้ในหน้าเดียว</div></div><div className="datepill">FELT-iT • LIFE WORKSPACE</div></div>
        <div className="stats"><div className="stat"><div className="statlabel">นัดหมายวันนี้</div><div className="statvalue">0 <span className="muted" style={{fontSize:14,fontWeight:400}}>รายการ</span></div></div><div className="stat"><div className="statlabel">งานที่ต้องทำ</div><div className="statvalue">0 <span className="muted" style={{fontSize:14,fontWeight:400}}>รายการ</span></div></div><div className="stat"><div className="statlabel">การประชุม</div><div className="statvalue">0 <span className="muted" style={{fontSize:14,fontWeight:400}}>รายการ</span></div></div></div>
        <div className="columns"><div><section className="panel"><div className="sectionhead"><h2>ตารางเวลาวันนี้</h2><CalendarDays size={18} color="#f47738"/></div><div className="empty">ยังไม่มีนัดหมายในวันนี้<br/>เพิ่มนัดหมายเพื่อเริ่มวางแผนวันของคุณ</div></section><section className="panel"><div className="sectionhead"><h2>งานที่ต้องทำ</h2><ListTodo size={18} color="#f47738"/></div><div className="empty">ยังไม่มีงานที่ต้องทำ</div></section></div>
        <div><section className="panel"><div className="sectionhead"><h2>บันทึกด่วน</h2><FileText size={18} color="#f47738"/></div><div className="empty">พื้นที่สำหรับไอเดียและบันทึกสำคัญของคุณ</div><button className="quickbtn" style={{width:'100%'}}><Plus size={15} style={{verticalAlign:'middle',marginRight:5}}/> สร้างบันทึก</button></section><section className="panel"><div className="sectionhead"><h2>ผู้ช่วยประชุม</h2><Mic2 size={18} color="#f47738"/></div><p className="muted" style={{fontSize:13,lineHeight:1.7}}>พื้นที่เตรียมพร้อมสำหรับบันทึกการประชุม สรุปประเด็น และติดตามงานที่ได้รับมอบหมาย</p><span className="tag">กำลังเตรียมระบบ</span></section></div></div>
        <div className="footer">FELT-iT LIFE ASSISTANT · Your day, organized.</div>
      </section>
    </div>
  </main>;
}
