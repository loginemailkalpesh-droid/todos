import {useState} from 'react';
import {View, Text, TouchableOpacity, ScrollView, TextInput,FlatList,StyleSheet} from 'react-native';


const App=()=>{
const [task,setTask]=useState("");
const [tasks,setTasks]=useState([]);
const [editIndex,setEditIndex]=useState(-1);

const handleAddTask=()=>{
if(tasks){
  if(editIndex!==-1){
    const updatedTask=[...tasks];
    updatedTask[editIndex]=task;
    setTasks(updatedTask);
    setEditIndex(-1);
  }
  else{
    setTasks([...tasks,task]);
  }
  setTask("");
}
}


const handleEditTask=(index)=>{
  const taskToEdit=tasks[index];
  setTask(taskToEdit);
  setEditIndex(index)
}

const handleDeleteTask=(index)=>{
  const updatedTask=[...tasks];
  updatedTask.splice(index,1);
  setTasks(updatedTask)
}

const renderItem=({item,index})=>{
  return(<View style={styles.task}>
    <Text  style={styles.itemList}>{item+""}</Text>
    <View style={styles.taskButtons}>
<TouchableOpacity onPress={()=>handleEditTask(index)}>
  <Text style={styles.editButton}>Edit</Text>
</TouchableOpacity>
<TouchableOpacity onPress={()=>handleDeleteTask(index)}>
  <Text style={styles.deleteButton}>Delete</Text>
</TouchableOpacity>
    </View>
  </View>);
}



return(
  <View style={styles.container}>
<Text style={styles.title}>Todo App</Text>
<TextInput style={styles.input}
placeholder='enter task'
value={task}
onChangeText={(text)=>setTask(text)}
/>

<TouchableOpacity
style={styles.addButton}
onPress={handleAddTask}
>
  <Text style={styles.addButtonText}>
    {editIndex!==-1?'Update Task':'Add Task'}{

    }
  </Text>

  </TouchableOpacity>
  <FlatList
  data={tasks}
  renderItem={renderItem}
  keyExtractor={(_item,index)=>index.toString()}
  />

</View>

);
};










// Styles for the components
const styles = StyleSheet.create({
  container: {
    flex: 1, // Take full screen height
    padding: 40, // Add padding around the container
    marginTop: 40, // Add margin at the top
  },
  title: {
    fontSize: 24, // Font size for the title
    fontWeight: "bold", // Bold font
    marginBottom: 20, // Margin below the title
  },
  heading: {
    fontSize: 30, // Font size for the heading
    fontWeight: "bold", // Bold font
    marginBottom: 7, // Margin below the heading
    color: "green", // Green color for the heading
  },
  input: {
    borderWidth: 3, // Border width for the input field
    borderColor: "#ccc", // Border color
    padding: 10, // Padding inside the input field
    marginBottom: 10, // Margin below the input field
    borderRadius: 10, // Rounded corners
    fontSize: 18, // Font size for the input text
  },
  addButton: {
    backgroundColor: "green", // Background color for the button
    padding: 10, // Padding inside the button
    borderRadius: 5, // Rounded corners
    marginBottom: 10, // Margin below the button
  },
  addButtonText: {
    color: "white", // Text color
    fontWeight: "bold", // Bold font
    textAlign: "center", // Center align the text
    fontSize: 18, // Font size for the button text
  },
  task: {
    flexDirection: "row", // Arrange items in a row
    justifyContent: "space-between", // Space between items
    alignItems: "center", // Align items vertically in the center
    marginBottom: 15, // Margin below each task
    fontSize: 18, // Font size for the task text
  },
  itemList: {
    fontSize: 19, // Font size for the task text
  },
  taskButtons: {
    flexDirection: "row", // Arrange buttons in a row
  },
  editButton: {
    marginRight: 10, // Margin to the right of the edit button
    color: "green", // Green color for the edit button text
    fontWeight: "bold", // Bold font
    fontSize: 18, // Font size for the edit button text
  },
  deleteButton: {
    color: "red", // Red color for the delete button text
    fontWeight: "bold", // Bold font
    fontSize: 18, // Font size for the delete button text
  },
});

export default App;

