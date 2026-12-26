import React from 'react'
import { FaFolder, FaRegFolder,FaFileAlt} from "react-icons/fa";
import './App.css'

function App() {
 
const [isOpen,setOpen]=React.useState(false)
const fileSystem = {
  name: "root",
  type: "folder",
  children: [
    {
      name: "src",
      type: "folder",
      children: [
        {
          name: "components",
          type: "folder",
          children: [
            { name: "Navbar.jsx", type: "file" },
            { name: "Sidebar.jsx", type: "file" },
          ],
        },
        {
          name: "pages",
          type: "folder",
          children: [
            { name: "Home.jsx", type: "file" },
            { name: "About.jsx", type: "file" },
          ],
        },
        { name: "App.jsx", type: "file" },
        { name: "index.css", type: "file" },
      ],
    },
    {
      name: "public",
      type: "folder",
      children: [
        { name: "index.html", type: "file" },
        { name: "favicon.ico", type: "file" },
      ],
    },
    { name: "package.json", type: "file" },
    { name: "README.md", type: "file" },
  ],
};

function FileExplorer({item}){
  
     if(item.type==='folder'){
      return(
       <div className="">
     <div className="MainMenu"><FaFolder/> {item.name}
     <div className="children">
{ item.children.map((child,index)=>(
        <FileExplorer key={index} item={child}/> 
     ))}
     </div>
    
    </div>
    </div>
    
      )
     
    }

    if(item.type==="file"){
      return(
        <div className="">
          <FaFileAlt/>  {item.name}
        </div>
      )
    }
    
  
}

  return (

    <>
   {/* <FaFolder/>
   <FaRegFolder/>
   <FaFileAlt/> */}
   <h1>File Explorer</h1>
    {}
   <FileExplorer item={fileSystem}/>

    </>
  )
}

export default App
