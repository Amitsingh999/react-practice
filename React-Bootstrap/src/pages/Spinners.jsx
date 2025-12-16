import Spinner from 'react-bootstrap/Spinner';
import SectionHeading from "../components/SectionHeading";
import { Container } from 'react-bootstrap';


function Spinners() {
  return (
    <Container>
            <SectionHeading
                title="Spinners"
                description="Spinners can be used to show the loading state in your projects."
            />
        
    <Spinner animation="border" role="status">
      <span className="visually-hidden">Loading...</span>
    </Spinner>
    </Container>
  );
}

export default Spinners;