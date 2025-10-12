import Photo from 'images/IMG_20230906_123554_1.jpg'
import './Child.css'
function Child(){

const name = "Agugoh David"
let department = "Software Engineering"
let matricNo = "24/1964"
const age = "17"
let courses = ["SEN209","COS201","COS102"]
    return(
        <div>
        <h3>My name is{name}</h3>
        <p>My department is {department}</p>
        <p>My matricNo is {matricNo}</p>
        <img src={Photo}/>
        </div>
    )
}
export default Child
