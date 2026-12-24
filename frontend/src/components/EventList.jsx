function EventList({ events, onDelete, deletingId }) {
  const formatDate = (dateValue) => {
    if (!dateValue) return 'N/A';
    return new Date(dateValue).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  if (events.length === 0) {
    return (
      <div className="card">
        <p className="empty-state">No events found.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Available Events ({events.length})</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Description</th>
              <th>Venue</th>
              <th>Event Date</th>
              <th>Max Participants</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event._id}>
                <td className="cell-strong">{event.title}</td>
                <td>
                  <span className="badge">{event.category}</span>
                </td>
                <td>{event.description}</td>
                <td>{event.venue}</td>
                <td>{formatDate(event.eventDate)}</td>
                <td>{event.maxParticipants}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => onDelete(event._id)}
                    disabled={deletingId === event._id}
                  >
                    {deletingId === event._id ? 'Deleting...' : 'Delete'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EventList;
