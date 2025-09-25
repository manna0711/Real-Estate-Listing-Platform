
import heroBg1 from '../assets/images/hero_bg_1.jpg';
import ContactInfo from '../components/ContactInfo';
// import { useAuth } from '../context/AuthContext';
// import { useSnackbar } from 'notistack';
// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useSnackbar } from 'notistack';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axios';


const Contact = () => {
  const { isAuthenticated, user } = useAuth();
  const { enqueueSnackbar } = useSnackbar();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Responsive design: use Bootstrap grid (already present)

  // Inline validation
  const validate = () => {
    const newErrors = {};
    if (!form.name) newErrors.name = 'Name is required.';
    if (!form.email) newErrors.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Invalid email.';
    if (!form.subject) newErrors.subject = 'Subject is required.';
    if (!form.message) newErrors.message = 'Message is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Prefill user info
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  // Confirmation email: trigger via backend (frontend just sends request)

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      enqueueSnackbar('Please fix the errors in the form.', { style: { background: '#FFD600', color: '#000' } });
      return;
    }
    if (!isAuthenticated) {
      enqueueSnackbar('You must login to send a message.', { style: { background: '#FFD600', color: '#000' } });
      navigate('/login');
      return;
    }
    setLoading(true);
    try {
  await axios.post('/admin/contact-message', form); // Backend should send confirmation email
      enqueueSnackbar('Message sent successfully!', { style: { background: '#FFD600', color: '#000' } });
      setForm({
        name: user?.name || '',
        email: user?.email || '',
        subject: '',
        message: ''
      });
      setErrors({});
    } catch (err) {
      enqueueSnackbar('Failed to send message.', { variant: 'error' });
    }
    setLoading(false);
  };

  return (
    <>
      {/* Hero Section */}
      <div className="hero page-inner overlay" style={{ backgroundImage: `url(${heroBg1})` }}>
        <div className="container">
          <div className="row justify-content-center align-items-center">
            <div className="col-lg-9 text-center mt-5">
              <h1 className="heading" data-aos="fade-up">Contact Us</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="section">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 mb-5 mb-lg-0" data-aos="fade-up" data-aos-delay="100">
              <ContactInfo />
            </div>
            <div className="col-lg-8" data-aos="fade-up" data-aos-delay="200">
              <form onSubmit={handleSubmit} noValidate>
                <div className="row">
                  <div className="col-6 mb-3">
                    <input
                      type="text"
                      className={`form-control${errors.name ? ' is-invalid' : ''}`}
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      disabled={!!user?.name}
                    />
                    {errors.name && <div className="invalid-feedback d-block">{errors.name}</div>}
                  </div>
                  <div className="col-6 mb-3">
                    <input
                      type="email"
                      className={`form-control${errors.email ? ' is-invalid' : ''}`}
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Your Email"
                      disabled={!!user?.email}
                    />
                    {errors.email && <div className="invalid-feedback d-block">{errors.email}</div>}
                  </div>
                  <div className="col-12 mb-3">
                    <input
                      type="text"
                      className={`form-control${errors.subject ? ' is-invalid' : ''}`}
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Subject"
                    />
                    {errors.subject && <div className="invalid-feedback d-block">{errors.subject}</div>}
                  </div>
                  <div className="col-12 mb-3">
                    <textarea
                      className={`form-control${errors.message ? ' is-invalid' : ''}`}
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Message"
                      rows="7"
                    ></textarea>
                    {errors.message && <div className="invalid-feedback d-block">{errors.message}</div>}
                  </div>
                  <div className="col-12 text-center">
                    <button type="submit" className="btn btn-primary px-5" disabled={loading} style={{ minWidth: 140 }}>
                      {loading ? <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> : 'Send Message'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact