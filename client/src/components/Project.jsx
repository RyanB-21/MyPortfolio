// Project showcases three real projects, each with an image,
// description, my role, and the outcome.
export default function Project() {
  return (
    <div>
      <h1>My Projects</h1>

      {/* Project 1: Database design project */}
      <div style={{ marginBottom: '30px' }}>
        <h2>E-Commerce Database System</h2>
        <img src="/ecommerce-erd.jpg" alt="E-Commerce ER Diagram" style={{ width: '400px' }} />
        <p>I designed an e-commerce database to organize information about customers, products, orders, and other parts of an online store. I created an ER diagram to show the relationships between the different entities and used SQL to manage and retrieve data from the database.</p>
        <p><strong>My Role:</strong> Database Design &amp; SQL Development</p>
        <p><strong>Outcome:</strong> Developed a structured database model that demonstrates how an e-commerce system can store and connect information efficiently.</p>
      </div>

      {/* Project 2: Data visualization project */}
      <div style={{ marginBottom: '30px' }}>
        <h2>Healthcare Data Visualization Dashboard</h2>
        <img src="/healthcare-dashboard.jpg" alt="Healthcare Data Visualization Dashboard" style={{ width: '400px' }} />
        <p>I created a data visualization dashboard using Google Data Studio (Looker Studio) to explore Canadians' access to regular healthcare providers. The dashboard highlighted the percentage of Canadians with a regular healthcare provider, trends in access over time, and differences in the percentage of Canadians with a regular healthcare provider.</p>
        <p><strong>My Role:</strong> Data Analysis &amp; Visualization</p>
        <p><strong>Outcome:</strong> Created three visualizations that presented healthcare data in a clear and easy-to-understand format.</p>
      </div>

      {/* Project 3: Team systems analysis project */}
      <div style={{ marginBottom: '30px' }}>
        <h2>Patient Health Management System</h2>
        <img src="/patient-health-usecase.jpg" alt="Patient Health Management System Use Case Diagram" style={{ width: '400px' }} />
        <p>I worked as part of a team to design a Patient Health Management System focused on supporting patients and healthcare-related activities. As part of the project, I used Microsoft Visio to create a use case diagram that organized the system's identified use cases and grouped them by subsystem.</p>
        <p><strong>My Role:</strong> System Analysis &amp; UML Design</p>
        <p><strong>Outcome:</strong> Created a structured use case diagram that clearly illustrated the interactions between users and the different subsystems of the Patient Health Management System.</p>
      </div>

    </div>
  );
}