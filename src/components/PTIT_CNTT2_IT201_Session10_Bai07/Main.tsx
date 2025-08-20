import Cart from "./Cart";
import "./UserLayout.css"

function Main () {
    return (
        <main style={{background: "#ffeeee", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", padding: "10px"}}>
            {Array.from({length: 12}).map((_, i) => (
                <Cart key = {i}/>
            ))}
        </main>
    )
}

export default Main