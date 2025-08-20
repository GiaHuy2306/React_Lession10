import Header from "./Header";
import Footer from "./Footer";
import Main from "./Main";
import Menu from "./Menu";
import "./AdminIndex.css"

function AdminIndex() {
    return (
        <div className="container">
            <Header></Header>
            <div className="content">
            <Menu></Menu>
            <Main></Main>
            </div>
            <Footer></Footer>
        </div>
    )
}

export default AdminIndex