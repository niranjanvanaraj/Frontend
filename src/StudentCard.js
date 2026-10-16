function StudentCard({ student }) {
    return (
        <div>
            <h3>Name: {student.name}</h3>
            <p>Username: {student.username}</p>
            <p>Email: {student.email}</p>
            <p>City: {student.address.city}</p>
           
        </div>
    );
}

export default StudentCard;