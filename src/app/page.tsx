import DashboardCards from '@/components/DashboardCards';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Welcome back, Dr. Jenkins 👋</h1>
          <p className={styles.subtitle}>Here is what's happening at the clinic today.</p>
        </div>
        <button className="btn-primary">+ New Appointment</button>
      </header>
      
      <DashboardCards />
      
      <div className={styles.mainGrid}>
        <section className={`${styles.section} glass-panel`}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Today's Appointments</h2>
            <button className={styles.viewAll}>View All</button>
          </div>
          <div className={styles.appointmentList}>
            {[
              { id: 1, name: 'Alice Freeman', time: '09:00 AM', type: 'General Checkup', status: 'In Progress' },
              { id: 2, name: 'Bob Smith', time: '10:30 AM', type: 'Dental Cleaning', status: 'Waiting' },
              { id: 3, name: 'Carol White', time: '11:15 AM', type: 'Consultation', status: 'Scheduled' },
            ].map(apt => (
              <div key={apt.id} className={styles.appointmentItem}>
                <div className={styles.aptTime}>{apt.time}</div>
                <div className={styles.aptInfo}>
                  <div className={styles.aptName}>{apt.name}</div>
                  <div className={styles.aptType}>{apt.type}</div>
                </div>
                <div className={`${styles.aptStatus} ${styles[apt.status.replace(' ', '')]}`}>
                  {apt.status}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={`${styles.section} glass-panel`}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Recent Patients</h2>
          </div>
          <div className={styles.patientList}>
            {[
              { id: 1, name: 'David Lee', age: 34, lastVisit: '2 days ago' },
              { id: 2, name: 'Emma Davis', age: 28, lastVisit: '1 week ago' },
              { id: 3, name: 'Frank Miller', age: 45, lastVisit: '3 weeks ago' },
            ].map(patient => (
              <div key={patient.id} className={styles.patientItem}>
                <div className={styles.patientAvatar}>{patient.name.charAt(0)}</div>
                <div className={styles.patientDetails}>
                  <div className={styles.patientName}>{patient.name}</div>
                  <div className={styles.patientMeta}>{patient.age} yrs • Last visit: {patient.lastVisit}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
