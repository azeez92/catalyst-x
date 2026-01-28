import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import aboutImg from '../assets/img-4.jpg'

function Catalyst() {
  return (
    <Container id="why-catalyst-x" fluid className='py-5 px-5 bg-black text-white'>
      <Row className='align-items-center'>

        <Col  xs={12} md={6} >
          <h3>WHY CATALYST X
          </h3>
          <h4>Why Attend Catalyst X?</h4>

          <p> Catalyst X is designed for people who want more than motivation — people who want direction, strategy, and results.</p>

          <p>At Catalyst X, you will:</p>

          <ul>
            <li> Gain insights from proven industry leaders</li>

            <li> Understand emerging trends shaping Africa’s future </li>

            <li> Learn practical strategies you can apply immediately</li>

            <li> Build high-value connections across industries</li>

            <li>  Position yourself for growth, leadership, and opportunity</li>
          </ul>
        </Col>
        <Col  xs={12} md={6}><img src={aboutImg} width="100%" height="500px" style={{ objectFit: "cover" }} alt="" /></Col>

      </Row>

    </Container>
  );
}

export default Catalyst;