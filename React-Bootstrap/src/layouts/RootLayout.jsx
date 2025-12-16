import { Container, Row, Col } from "react-bootstrap";
import { NavLink, Outlet } from "react-router-dom";
import { ArrowRight } from "react-bootstrap-icons";

const RootLayout = () => {
  return (
    <Container className="bg-light">
      <h1 className="my-3">React Bootstrap Components</h1>
      <Row>
        <Col className="sidebar-col card" md={3} lg={3}>
          <p className="btn ms-4 px-4 btn-primary">Bootstrap Components</p>
          <ul>
            <p className="fw-bold">Non Interactive Components</p>
            <li>
              <ArrowRight size={16} className="me-2 text-dark" />
              <NavLink to="/badge">Badges</NavLink>
            </li>
            <li>
              <ArrowRight size={16} className="me-2 text-dark" />
              <NavLink to="/breadcrumbs">Breadcrumbs</NavLink>
            </li>
            <li>
              <ArrowRight size={16} className="me-2 text-dark" />
              <NavLink to="/button">Buttons</NavLink>
            </li>
            <li>
              <ArrowRight size={16} className="me-2 text-dark" />
              <NavLink to="/button-groups">Button-Groups</NavLink>
            </li>
            <li>
              <ArrowRight size={16} className="me-2 text-dark" />
              <NavLink to="/card">Card</NavLink>
            </li>
            <li>
              <ArrowRight size={16} className="me-2 text-dark" />
              <NavLink to="/images">Images</NavLink>
            </li>
            <li>
              <ArrowRight size={16} className="me-2 text-dark" />
              <NavLink to="/list-group">List Group</NavLink>
            </li>
            <li>
              <ArrowRight size={16} className="me-2 text-dark" />
              <NavLink to="/figures-example">Figures</NavLink>
            </li>
            <li>
              <ArrowRight size={16} className="me-2 text-dark" />
              <NavLink to="/rb-pagination">Pagination</NavLink>
            </li>
            <li>
              <ArrowRight size={16} className="me-2 text-dark" />
              <NavLink to="/rb-progressbars">Progress Bars</NavLink>
            </li>

            <li>
              <ArrowRight size={16} className="me-2 text-dark" />
              <NavLink to="/rb-spinners">Spinners</NavLink>
            </li>

            <li>
              <ArrowRight size={16} className="me-2 text-dark" />
              <NavLink to="/rb-tables">Tables</NavLink>
            </li>

            <li>
              <ArrowRight size={16} className="me-2 text-dark" />
              <NavLink to="/rb-practice">Practice</NavLink>
            </li>

            <li>
              <ArrowRight size={16} className="me-2 text-dark" />
              <NavLink to="/rb-closebutton">Close Button</NavLink>
            </li>
            <p className="fw-bold">Non Interactive Components</p>
          </ul>
        </Col>
        <Col className="content-col card" md={8} lg={8}>
          <Outlet />
        </Col>
      </Row>
    </Container>
  );
};

export default RootLayout;
