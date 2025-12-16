import Button from 'react-bootstrap/Button';
import SectionHeading from '../components/SectionHeading';
import Card from 'react-bootstrap/Card';
import { Container, Row, Col } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import axios from "axios";

function CardBasicExample() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => {
        setProducts(res.data.products);
      })
      .catch((err) => {
        console.log("Error:", err);
      });
  }, []);

  return (
    <Container>
      <SectionHeading
        title="Cards"
        description="Bootstrap’s cards provide a flexible and extensible content container with multiple variants and options."
      />

      <Row>
        {products.length === 0 && <p>Loading products...</p>}

        {products.map((item) => (
          <Col key={item.id} md={4} sm={6} xs={12}>

            <Card style={{ width: '100%', marginBottom: "20px" }}>
              <Card.Img variant="top" src={item.thumbnail} />
              <Card.Body>
                <Card.Title>{item.title}</Card.Title>
                <Card.Text>
                  {item.description.substring(0, 50)}...
                </Card.Text>
                <Button variant="primary">₹ {item.price}</Button>
              </Card.Body>
            </Card>

          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default CardBasicExample;
