import styles from './page.module.css';

const patients = [
  { id: 'PT-1001', name: 'Alice Freeman', age: 34, gender: 'Female', phone: '+1 234-567-8901', status: 'Active' },
  { id: 'PT-1002', name: 'Bob Smith', age: 45, gender: 'Male', phone: '+1 234-567-8902', status: 'Inactive' },
  { id: 'PT-1003', name: 'Carol White', age: 28, gender: 'Female', phone: '+1 234-567-8903', status: 'Active' },
  { id: 'PT-1004', name: 'David Lee', age: 52, gender: 'Male', phone: '+1 234-567-8904', status: 'Active' },
  { id: 'PT-1005', name: 'Emma Davis', age: 31, gender: 'Female', phone: '+1 234-567-8905', status: 'Active' },
  { id: 'PT-1006', name: 'Frank Miller', age: 60, gender: 'Male', phone: '+1 234-567-8906', status: 'Inactive' },
];

export default function Patients() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Patients</h1>
          <p className={styles.subtitle}>Manage your clinic's patient records.</p>
        </div>
        <button className="btn-primary">+ Add New Patient</button>
      </header>

      <div className={`${styles.tableContainer} glass-panel`}>
        <div className={styles.tableHeader}>
          <div className={styles.filterGroup}>
            <input type="text" placeholder="Search patients..." className={styles.searchInput} />
            <select className={styles.selectFilter}>
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Patient ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map(patient => (
              <tr key={patient.id}>
                <td className={styles.idCell}>{patient.id}</td>
                <td className={styles.nameCell}>
                  <div className={styles.avatar}>{patient.name.charAt(0)}</div>
                  {patient.name}
                </td>
                <td>{patient.age}</td>
                <td>{patient.gender}</td>
                <td>{patient.phone}</td>
                <td>
                  <span className={`${styles.statusBadge} ${styles[patient.status]}`}>
                    {patient.status}
                  </span>
                </td>
                <td>
                  <button className={styles.actionBtn}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className={styles.pagination}>
          <span className={styles.pageInfo}>Showing 1 to 6 of 1,248 entries</span>
          <div className={styles.pageControls}>
            <button className={styles.pageBtn} disabled>Prev</button>
            <button className={`${styles.pageBtn} ${styles.activePage}`}>1</button>
            <button className={styles.pageBtn}>2</button>
            <button className={styles.pageBtn}>3</button>
            <button className={styles.pageBtn}>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
