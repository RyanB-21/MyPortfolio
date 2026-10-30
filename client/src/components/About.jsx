// About displays a photo, bio, and downloadable resume.
export default function About() {
  return (
    <div>
      <h1>About Me</h1>

      {/* Profile photo, stored in the public folder */}
      <img src="/photo.jpg" alt="Ryan Baboolal" style={{ width: '200px', borderRadius: '8px' }} />

      <p>Hi, I'm Ryan Baboolal, a Digital Health Engineering Technology student at Centennial College's Progress Campus. I'm passionate about the intersection of technology and healthcare, with a particular interest in web development, software design, and building applications that are both practical and easy to use. My goal is to build a career in software development and healthcare technology, using what I learn to create solutions that make a real difference in people's lives. Outside of the classroom, I enjoy exploring new technologies, working on personal projects, and spending time with family and friends.</p>

      {/* Resume download link, 'download' attribute forces a file download instead of opening in browser */}
      <a href="/resume.pdf" download>Download My Resume</a>
    </div>
  );
}