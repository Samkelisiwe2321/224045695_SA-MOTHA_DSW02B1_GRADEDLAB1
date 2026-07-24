import ClassCard from "./ClassCard";

function ClassList({ classes, onBook }) {
    return (
        <div className="class-list">
            <h2>Available Classes</h2>
            {classes.map((classItem) => (
                <ClassCard 
                    key={classItem.id}
                    classname={classItem.classname}
                    trainer={classItem.trainer}
                    availableSlots={classItem.availableSlots}
                    onBook={() => onBook(classItem.id)}
                />
            ))}
        </div>
    );
}

export default ClassList;
