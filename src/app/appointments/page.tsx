import styles from './page.module.css';

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', 
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
];

const appointments = [
  { id: 1, time: '09:00 AM', duration: 1, patient: 'Alice Freeman', type: 'General Checkup', color: 'primary' },
  { id: 2, time: '10:30 AM', duration: 1, patient: 'Bob Smith', type: 'Dental Cleaning', color: 'secondary' },
  { id: 3, time: '01:00 PM', duration: 2, patient: 'David Lee', type: 'Surgery Consultation', color: 'warning' },
  { id: 4, time: '03:30 PM', duration: 1, patient: 'Emma Davis', type: 'Follow up', color: 'success' },
];

export default function Appointments() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Appointments</h1>
          <p className={styles.subtitle}>Schedule and manage upcoming appointments.</p>
        </div>
        <div className={styles.headerActions}>
          <div className={styles.dateSelector}>
            <button className={styles.iconBtn}>&lt;</button>
            <span className={styles.currentDate}>Today, Oct 24</span>
            <button className={styles.iconBtn}>&gt;</button>
          </div>
          <button className="btn-primary">+ New Appointment</button>
        </div>
      </header>

      <div className={`${styles.calendarContainer} glass-panel`}>
        <div className={styles.timeline}>
          {timeSlots.map(time => (
            <div key={time} className={styles.timeSlot}>
              <div className={styles.timeLabel}>{time}</div>
              <div className={styles.timeLine}></div>
            </div>
          ))}
          
          {/* Absolute positioned appointments */}
          <div className={styles.appointmentsLayer}>
            {appointments.map(apt => {
              const startIndex = timeSlots.indexOf(apt.time);
              if (startIndex === -1) return null;
              
              // Calculate position based on time slot index (each slot is approx 60px height)
              const top = startIndex * 60 + 20; // 20px padding top offset
              const height = apt.duration * 60 - 5; // 5px gap
              
              return (
                <div 
                  key={apt.id} 
                  className={`${styles.appointmentCard} ${styles[apt.color]}`}
                  style={{ top: `${top}px`, height: `${height}px` }}
                >
                  <div className={styles.aptHeader}>
                    <span className={styles.aptPatient}>{apt.patient}</span>
                    <span className={styles.aptTimeText}>{apt.time}</span>
                  </div>
                  <div className={styles.aptType}>{apt.type}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
