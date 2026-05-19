import React from 'react'
import '../styles/navbar.css'

const Navbar = () => {
  return (
    <nav className='nav'>
      <div className='nav-logo'>
        Navbar
      </div>
      <div className='nav-links'>
        <a href='#home'>Home</a>
        <a href='#about'>About</a>
        <a href='#contact'>Contact</a>
      </div>
      <button className='nav-button'>Get Started</button>
    </nav>
  )
}

export default Navbar



// const Navbar = () => {

//     const [name, setname] = useState("Ade")

//     const handleName =() =>{
//         if (name == "Ade") {
//             setname("Awwal")  
//         }else(
//             setname("Ade")
//         )
//     }

//     const styles ={
//         "backgroundColor":"green",
//         "color": "white"
//     }


//     const handleCounter =() =>{
//         if (counter < + 1) {
//             setCounter(counter + 1)
//         }
//     }
//     // const name ="Ade"

//   return (
//     <div className='nav'>
//         <h1>hello {name}, welcome to the Movies</h1>
//       <div className='logo'>logo</div>

//       <div className='links'>
//         <a style={styles}  href="">Home</a>
//         <a style={styles} href="">Movies</a>
//         <a style={styles} href="">last search</a>
//       </div>

//       <button onClick={handleName}>change name</button>
//       <h2>count: {counter}</h2>
//       <button onClick={handleCounter}>+ 1</button>
//     </div>
//   )
// }

// export default Navbar


