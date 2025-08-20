import Header from "./Header";
import Navbar from "./Navbar";
import Menu from "./Menu";
import Main from "./Main";
import Article from "./Article";
import "./UserLayout.css"

function UserLayout () {
    return (
        <div className="container">
            <Header></Header>
            <Navbar></Navbar>
            <div className="content">
                <Menu></Menu>
                <Main></Main>
                <Article></Article>
            </div>
        </div>
    )
}

export default UserLayout;