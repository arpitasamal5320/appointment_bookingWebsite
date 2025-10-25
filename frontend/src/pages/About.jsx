//import { assets } from "../assets/assets"; // ✅ import assets
import { assets } from "../context/components/assets/assets";

const About = () => {
  return (
    <div className="container my-5">
      {/* About Us Section */}
      <div className="row align-items-center mb-5">
        {/* Left side - Image */}
        <div className="col-lg-6 mb-4 mb-lg-0">
          <img
            src={assets.about_image} // ✅ replaced with assets.about_image
            alt="Doctors"
            className="img-fluid rounded shadow"
          />
        </div>

        {/* Right side - Text */}
        <div className="col-lg-6">
          <h2 className="fw-bold mb-3 text-uppercase">About Us</h2>
          <p className="mb-3">
            Welcome to Prescripto, your trusted partner in managing your
            healthcare needs conveniently and efficiently. At Prescripto, we
            understand the challenges individuals face when it comes to
            scheduling doctor appointments and managing their health records.
          </p>
          <p className="mb-3">
            Prescripto is committed to excellence in healthcare technology. We
            continuously strive to enhance our platform, integrating the latest
            advancements to improve user experience and deliver superior
            service. Whether you're booking your first appointment or managing
            ongoing care, Prescripto is here to support you every step of the
            way.
          </p>
          <h5 className="fw-bold mt-4">Our Vision</h5>
          <p>
            Our vision at Prescripto is to create a seamless healthcare
            experience for every user. We aim to bridge the gap between patients
            and healthcare providers, making it easier for you to access the
            care you need, when you need it.
          </p>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="text-center mb-4">
        <h3 className="fw-bold text-uppercase">Why Choose Us</h3>
      </div>

      <div className="row text-center">
        {/* Card 1 */}
        <div className="col-md-4 mb-4">
          <div className="p-4 border rounded shadow-sm h-100">
            <h5 className="fw-bold text-uppercase">Efficiency</h5>
            <p className="text-muted">
              Streamlined appointment scheduling that fits into your busy
              lifestyle.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4 mb-4">
          <div className="p-4 border rounded shadow-sm h-100">
            <h5 className="fw-bold text-uppercase">Convenience</h5>
            <p className="text-muted">
              Access to a network of trusted healthcare professionals in your
              area.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4 mb-4">
          <div className="p-4 border rounded shadow-sm h-100">
            <h5 className="fw-bold text-uppercase">Personalization</h5>
            <p className="text-muted">
              Tailored recommendations and reminders to help you stay on top of
              your health.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
