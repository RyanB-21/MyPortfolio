// Services lists what I offer, each with an icon,
// title, and short description.
export default function Services() {
  return (
    <div>
      <h1>Services</h1>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center' }}>

        <div style={{ textAlign: 'center', width: '180px' }}>
          <img src="/web-dev.png" alt="Web Development" style={{ width: '80px' }} />
          <h3>Web Development</h3>
          <p>Building responsive, user-friendly websites and applications using React and modern web technologies.</p>
        </div>

        <div style={{ textAlign: 'center', width: '180px' }}>
          <img src="/database.png" alt="Database Design and SQL" style={{ width: '80px' }} />
          <h3>Database Design & SQL</h3>
          <p>Designing structured databases and writing SQL queries to organize and manage data efficiently.</p>
        </div>

        <div style={{ textAlign: 'center', width: '180px' }}>
          <img src="/data-analysis.png" alt="Data Analysis and Visualization" style={{ width: '80px' }} />
          <h3>Data Analysis & Visualization</h3>
          <p>Turning raw data into clear, easy-to-understand dashboards and visual reports.</p>
        </div>

        <div style={{ textAlign: 'center', width: '180px' }}>
          <img src="/uml.png" alt="Systems Analysis and UML Design" style={{ width: '80px' }} />
          <h3>Systems Analysis & UML Design</h3>
          <p>Analyzing system requirements and creating use case diagrams to map out how software components interact.</p>
        </div>

        <div style={{ textAlign: 'center', width: '180px' }}>
          <img src="/programming.png" alt="General Programming" style={{ width: '80px' }} />
          <h3>General Programming</h3>
          <p>Writing clean, functional code in Java, C#, Python, and other languages to solve practical problems.</p>
        </div>

      </div>
    </div>
  );
}