function ClassCard({ classname, trainer, availableSlots, onBook }) {
  return (
    <div className="class-card">
      <h3>{classname}</h3>
      <p>Trainer: {trainer}</p>
      <p>Available Slots: {availableSlots}</p>
      {availableSlots > 0 ? (
        <button onClick={onBook}>Book Now</button>
      ) : (
        <p className="fully-booked">Fully Booked</p>
      )}
    </div>
  );
}

export default ClassCard;
