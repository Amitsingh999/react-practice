import SectionHeading from "../components/SectionHeading";
import { Container } from 'react-bootstrap';
import Pagination from 'react-bootstrap/Pagination';

const RBPagination = () => {
  let active = 2;
  let items = [];

  for (let number = 1; number <= 5; number++) {
    items.push(
      <Pagination.Item key={number} active={number === active}>
        {number}
      </Pagination.Item>
    );
  }

  return (
    <Container>
            <SectionHeading
                title="Pagination"
                description="A set of presentational components for building pagination UI."
            />
    
    <div>
      <Pagination>{items}</Pagination>
      <br />
      <Pagination size="lg">{items}</Pagination>
      <br />
      <Pagination size="sm">{items}</Pagination>
    </div>
    </Container>
  );
};

export default RBPagination;
