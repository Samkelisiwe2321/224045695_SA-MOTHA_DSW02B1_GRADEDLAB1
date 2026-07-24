import { useState, useEffect } from 'react'
import ClassList from "./components/ClassList";



function App() {
  const[classes, setClasses] = useState([
    {
      id: 5,
      classname: "Boxing",
      trainer: "John",
      availableSlots: 10,
      BookButton: "Book Now"


    },
    {
      id: 9,
      classname: "yoga",
      trainer: "Angel",
      availableSlots: 3,
      BookButton: "Book Now"
    },
    {
      id: 7,
      classname: "Pilates",
      trainer: "Samanta",
      availableSlots: 10,
      BookButton: "Book Now"
    }


    
  ]);
function handleBook(classID){
  setClasses(classes.map((classItem) =>{
    if(classItem.id === classID){
      return{...classItem, availableSlots: classItem.availableSlots - 1};

    }
    return classItem;
  }))
}
useEffect(() => {
  console.log("Classes updated:", classes);
}, [classes]);
  
  return (
    <div>
      <ClassList classes={classes} onBook={handleBook} />

    </div>
  
  );
}

export default App
