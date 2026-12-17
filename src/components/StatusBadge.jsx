export default function StatusBadge({ available }) {
  return (
    <span className={available ? 'badge badge-ok' : 'badge badge-no'}>
      {available ? 'Pieejams' : 'Izīrēts'}
    </span>
  );
}