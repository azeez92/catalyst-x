import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import aboutImg from '../assets/img-4.jpg'

function About() {
  return (
    <Container id="contact" className='py-5'>
      <Row className='align-items-center'>
        <Col  xs={12} md={6}><img src={aboutImg} width="100%" height="500px" style={{ objectFit: "cover" }} alt="" /></Col>
        <Col  xs={12} md={6} className='mt-4' >
          <h2 className='text-muted mb-2' >Catalyst X 2026</h2>
       

    <h4>Email</h4>
   <p> info@digitalcreatorafrica.com
</p>

<h4>
    
        Instagram
</h4>
   <p> @digitalcreatorafrica
    
</p>
<p>
    Venue
    Africa Creative Market, Lagos, Nigeria
</p>

<p>
    Newsletter
    @digitalcreatorafrica
</p>
       
       
       </Col>
      </Row>

    </Container>
  );
}

export default About;