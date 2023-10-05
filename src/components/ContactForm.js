import React, { useState } from 'react';
import emailjs from 'emailjs-com';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    url: '',
    message: '',
  });

  const [isSuccessVisible, setIsSuccessVisible] = useState(false);
  const [isErrorVisible, setIsErrorVisible] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name) {
      errors.name = 'Name is required';
    }
    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Invalid email address';
    }
    if (!formData.url) {
      errors.url = 'URL is required';
    }
    if (!formData.message) {
      errors.message = 'Message is required';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      try {
        const emailParams = {
          name: formData.name,
          email: formData.email,
          url: formData.url,
          message: formData.message,
        };

        const response = await emailjs.send(
          'service_61zvu63',
          'template_5hqs4sj',
          emailParams,
          'PU8AdUL7KYfa63Std'
        );

        if (response.status === 200) {
          setIsSuccessVisible(true);
          setFormData({
            name: '',
            email: '',
            url: '',
            message: '',
          });

          setTimeout(() => {
            setIsSuccessVisible(false);
          }, 1500);
        } else {
          setIsErrorVisible(true);
          console.error('Error sending email:', response);

          setTimeout(() => {
            setIsErrorVisible(false);
          }, 1500);
        }
      } catch (error) {
        setIsErrorVisible(true);
        console.error('Error submitting form', error);

        setTimeout(() => {
          setIsErrorVisible(false);
        }, 1500);
      }
    }
  };

  return (
    <div>
      <section data-bs-version="5.1" className="form5 cid-tMumVJvym2" id="form5-1">
        <div className="container">
          <div className="mbr-section-head">
            <h3 className="mbr-section-title mbr-fonts-style align-center mb-0 display-2">
              <strong>Contact Us Now</strong>
            </h3>
          </div>
          <div className="row justify-content-center mt-4">
            <div className="col-lg-8 mx-auto mbr-form" data-form-type="formoid">
              <form onSubmit={handleSubmit}>
                <input
                  type="hidden"
                  name="email"
                  data-form-email="true"
                  defaultValue="CGlJLfWdyq1ux23Q4XK3jbmiPv2rpJSL2MUQfpMZBdsdZOdjIUrgtJBFGpbya3zhyk36XVX3LHS0knxXSAH1iyBBMHZi5LEbrIhzLawfbbFZZtTBpr0j4ngZDxP/Iclz"
                />
                <div className="dragArea row">
                  <div className="col-md col-sm-12 form-group mb-3" data-for="name">
                    <input
                      type="text"
                      name="name"
                      placeholder="Name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`form-control ${formErrors.name ? 'is-invalid' : ''}`}
                    />
                    {formErrors.name && <div className="invalid-feedback">{formErrors.name}</div>}
                  </div>
                  <div className="col-md col-sm-12 form-group mb-3" data-for="email">
                    <input
                      type="email"
                      name="email"
                      placeholder="E-mail"
                      value={formData.email}
                      onChange={handleChange}
                      className={`form-control ${formErrors.email ? 'is-invalid' : ''}`}
                    />
                    {formErrors.email && <div className="invalid-feedback">{formErrors.email}</div>}
                  </div>
                  <div className="col-12 form-group mb-3" data-for="url">
                    <input
                      type="url"
                      name="url"
                      placeholder="Your Site"
                      value={formData.url}
                      onChange={handleChange}
                      className={`form-control ${formErrors.url ? 'is-invalid' : ''}`}
                    />
                    {formErrors.url && <div className="invalid-feedback">{formErrors.url}</div>}
                  </div>
                  <div className="col-12 form-group mb-3" data-for="message">
                    <textarea
                      name="message"
                      placeholder="Message"
                      value={formData.message}
                      onChange={handleChange}
                      className={`form-control ${formErrors.message ? 'is-invalid' : ''}`}
                    />
                    {formErrors.message && <div className="invalid-feedback">{formErrors.message}</div>}
                  </div>
                  <div className="col-lg-12 col-md-12 col-sm-12 align-center mbr-section-btn">
                    <button type="submit" className="btn btn-secondary display-4">
                      Send message
                    </button>
                  </div>
                </div>
              </form>
              {isSuccessVisible && (
                <div className="alert alert-success col-12 mt-3">Thanks for filling out the form!</div>
              )}
              {isErrorVisible && (
                <div className="alert alert-danger col-12 mt-3">Oops...! Some problem occurred.</div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactForm;
