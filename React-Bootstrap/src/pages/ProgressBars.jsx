import { Container } from 'react-bootstrap';
import ProgressBar from 'react-bootstrap/ProgressBar';
import SectionHeading from '../components/SectionHeading';

function ProgressBars() {
    return (
        <Container>
            <SectionHeading
                title="Progress bar"
                description="Provide up-to-date feedback on the progress of a workflow or action with simple yet flexible progress bars."
            />

            <ProgressBar now={60} />
        </Container>)
}

export default ProgressBars;