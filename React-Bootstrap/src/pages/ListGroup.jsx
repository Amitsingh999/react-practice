import ListGroup from 'react-bootstrap/ListGroup';
import SectionHeading from '../components/SectionHeading';
import Container from 'react-bootstrap/Container';

function ListGroups() {
  return (
    <Container>
      <SectionHeading
        title="List Groups"
        description="List groups are a flexible and powerful component for displaying a series of content. Modify and extend them to support just about any content within."
      />
    <ListGroup>
      <ListGroup.Item>Cras justo odio</ListGroup.Item>
      <ListGroup.Item>Dapibus ac facilisis in</ListGroup.Item>
      <ListGroup.Item>Morbi leo risus</ListGroup.Item>
      <ListGroup.Item>Porta ac consectetur ac</ListGroup.Item>
      <ListGroup.Item>Vestibulum at eros</ListGroup.Item>
    </ListGroup>
    </Container>
  );
}

export default ListGroups;