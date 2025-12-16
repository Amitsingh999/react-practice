import { Container } from "react-bootstrap";
import Badge from 'react-bootstrap/Badge';
import SectionHeading from "../components/SectionHeading";

const RBBadge = () => {
    return (
        <Container>
            <SectionHeading
                title="Badges"
                description="Badges scale to match the size of the immediate parent element by using relative font sizing and em units."
            />
            <div className="mt-5">
           
            <h1>
                Example heading <Badge bg="secondary">New</Badge>
            </h1>
            <h2>
                Example heading <Badge bg="secondary">New</Badge>
            </h2>
            <h3>
                Example heading <Badge bg="secondary">New</Badge>
            </h3>
            <h4>
                Example heading <Badge bg="secondary">New</Badge>
            </h4>
            <h5>
                Example heading <Badge bg="secondary">New</Badge>
            </h5>
            <h6>
                Example heading <Badge bg="secondary">New</Badge>
            </h6>

        </div>


        </Container>
    );
};

export default RBBadge
