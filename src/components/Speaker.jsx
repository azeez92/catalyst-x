import React, { useEffect, useState } from 'react'
import Carousel from 'react-bootstrap/Carousel'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'

// importing images
import speaker1 from '../assets/speaker/davido.png'
import speaker2 from '../assets/speaker/Aishat.jpg'
import speaker3 from '../assets/speaker/tony.jpg'
import speaker4 from '../assets/speaker/nons.jpg'
import speaker5 from '../assets/speaker/chimamanda.jpg'
import speaker6 from '../assets/speaker/peter.jpg'
import speaker7 from '../assets/speaker/mykel-parish.jpg'
import speaker8 from '../assets/speaker/funke.jpg'
import speaker9 from '../assets/speaker/Desmond.jpg'

// ALL SPEAKERS (FLAT ARRAY)
const allSpeakers = [
  { image: speaker1, name: "David Adeleke", role: "Artist" },
  { image: speaker2, name: "Aishat Buhari", role: "Former First Lady" },
  { image: speaker3, name: "Tony Elumelu", role: "Business Tycoon" },
  { image: speaker4, name: "Nos Miraj", role: "Influencer" },
  { image: speaker5, name: "Chimamanda Ngozi Adichie", role: "Writer" },
  { image: speaker6, name: "Peter Obi", role: "Business Tycoon" },
  { image: speaker7, name: "Mykel Parish", role: "Diplomat" },
  { image: speaker8, name: "Funke Akindele", role: "Artist" },
  { image: speaker9, name: "Desmond Elliot", role: "Artist & Politician" }
]

// UTILITY: SPLIT INTO SLIDES
const chunkArray = (array, size) => {
  const result = []
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size))
  }
  return result
}

const Speaker = () => {
  const [slides, setSlides] = useState([])

  useEffect(() => {
    const updateSlides = () => {
      const isMobile = window.innerWidth < 768
      const perSlide = isMobile ? 1 : 3
      setSlides(chunkArray(allSpeakers, perSlide))
    }

    updateSlides()
    window.addEventListener('resize', updateSlides)
    return () => window.removeEventListener('resize', updateSlides)
  }, [])

  return (
    <>
      <section id='speaker' className="mt-5 text-center mb-4">
        <h1>Meet the Speakers</h1>
        <p>Inspiring Experience, Bold Ideals. Catalyst with the difference</p>
      </section>

      <Carousel interval={3500} pause={false} indicators={false} className="pb-5">
        {slides.map((group, index) => (
          <Carousel.Item key={index}>
            <Container>
              <Row className="g-4 justify-content-center">

                {group.map((speaker, idx) => (
                  <Col xs={12} md={4} key={idx}>
                    <div className="speaker-card">

                      <img
                        src={speaker.image}
                        alt={speaker.name}
                        className="speaker-img"
                      />

                      <div className="speaker-overlay"></div>

                      <div className="speaker-info">
                        <h5>{speaker.name}</h5>
                        <span>{speaker.role}</span>
                      </div>

                    </div>
                  </Col>
                ))}

              </Row>
            </Container>
          </Carousel.Item>
        ))}
      </Carousel>
    </>
  )
}

export default Speaker
