import { Container } from 'react-bootstrap';
import Breadcrumb from 'react-bootstrap/Breadcrumb';
import SectionHeading from '../components/SectionHeading';

function Breadcrumbs() {
  return (
    <Container>
            <SectionHeading
                title="Breadcrumbs"
                description="Indicate the current page’s location within a navigational hierarchy that automatically adds separators via CSS."
            />

    <Breadcrumb>
      <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
      <Breadcrumb.Item href="https://getbootstrap.com/docs/4.0/components/breadcrumb/">
        Library
      </Breadcrumb.Item>
      <Breadcrumb.Item active>Data</Breadcrumb.Item>
    </Breadcrumb>
    </Container>
  );
}

export default Breadcrumbs;