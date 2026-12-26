import React from 'react'
import { FaFolder, FaRegFolder,FaFileAlt} from "react-icons/fa";
import './App.css'

function App() {
 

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


  return (

    <>
   {/* <FaFolder/>
   <FaRegFolder/>
   <FaFileAlt/> */}
    </>
  )
}

export default App
