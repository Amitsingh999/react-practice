import Button from 'react-bootstrap/Button';
import SectionHeading from '../components/SectionHeading';
import { Container } from 'react-bootstrap';
const RBButton = () => {
    return (
        <>
            <Container>
                <SectionHeading
                    title="Buttons"
                    description="Use Bootstrap’s custom button styles for actions in forms, dialogs, and more with support for multiple sizes, states, and more."
                />


                <Button variant="primary">Primary</Button>


               

            </Container>
        </>);
};
export default RBButton
