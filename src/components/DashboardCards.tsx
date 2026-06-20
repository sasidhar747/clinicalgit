import styles from './DashboardCards.module.css';

const stats = [
  { id: 1, title: 'Total Patients', value: '1,248', change: '+12%', isPositive: true, icon: '👥' },
  { id: 2, title: 'Today Appointments', value: '42', change: '+4', isPositive: true, icon: '📅' },
  { id: 3, title: 'Revenue (Monthly)', value: '$24,500', change: '+8.5%', isPositive: true, icon: '💵' },
  { id: 4, title: 'Cancellations', value: '3', change: '-2', isPositive: true, icon: '❌' },
];

export default function DashboardCards() {
  return (
    <div className={styles.grid}>
      {stats.map(stat => (
        <div key={stat.id} className={`${styles.card} glass-panel`}>
          <div className={styles.iconContainer}>{stat.icon}</div>
          <div className={styles.info}>
            <h3 className={styles.title}>{stat.title}</h3>
            <div className={styles.valueContainer}>
              <span className={styles.value}>{stat.value}</span>
              <span className={`${styles.change} ${stat.isPositive ? styles.positive : styles.negative}`}>
                {stat.change}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
