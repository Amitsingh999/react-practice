import { Container, Row, Col } from "react-bootstrap"
import { NavLink, Outlet } from "react-router-dom"


const AdminLayout = () => {
    return (
        <Container>
            <Row>
                <Col>
                    <ul>
                         <li>
                            <NavLink to={{
                                pathname: "/", search: "?query=string"
                                , hash: "#hash"
                            }}>Home </NavLink>
                        </li>
                         <li>
                            <NavLink to ="/admin-home">AdminHome</NavLink>
                        </li>
                        <li>
                            <NavLink to ="/Admin1">Admin1</NavLink>
                        </li>

                        <li>
                            <NavLink to ="/admin2">Admin2</NavLink>
                        </li>
                        
                    </ul>
                </Col>

                <Col><Outlet/>
                </Col>
            </Row>
        </Container>
    )
}

export default AdminLayout