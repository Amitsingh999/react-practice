import Button from 'react-bootstrap/Button';
import SectionHeading from '../components/SectionHeading';
import { Container } from 'react-bootstrap';
const ButtonGroups = () => {
    return (
        <>
            <Container>
                <SectionHeading
                    title="Buttons-Groups"
                    description="Group a series of buttons together on a single line or stack them in a vertical column."
                />

                {["primary", "secondary", "success", "warning", "danger", "info", "light", "dark"
                    ,].map((btnType, index) => (
                        <Button variant={btnType} key={index} className=
                            "me-2">
                            {btnType}
                        </Button>
                    ))}

            </Container>
        </>);
};
export default ButtonGroups
