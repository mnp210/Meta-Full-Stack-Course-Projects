import { useState } from 'react';
import useSubmit from '../hooks/useSubmit.js';
import { useAlertContext } from '../context/AlertContext.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(values) {
  const errors = {};
  if (!values.firstName.trim()) errors.firstName = 'Required';
  if (!values.email.trim()) errors.email = 'Required';
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Invalid email address';
  if (!values.comment.trim()) errors.comment = 'Required';
  else if (values.comment.trim().length < 25) errors.comment = 'Must be at least 25 characters';
  return errors;
}

export default function ContactMeSection() {
  const { isLoading, submit } = useSubmit();
  const { onOpen } = useAlertContext();

  const [values, setValues] = useState({
    firstName: '',
    email: '',
    type: 'hireMe',
    comment: '',
  });
  const [touched, setTouched] = useState({});
  const errors = validateContact(values);

  const handleChange = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ firstName: true, email: true, comment: true });
    if (Object.keys(errors).length > 0) return;

    const result = await submit(values);
    onOpen(result.type, result.message);
    if (result.type === 'success') {
      setValues({ firstName: '', email: '', type: 'hireMe', comment: '' });
      setTouched({});
    }
  };

  return (
    <section id="contactme-section" className="contact-section" aria-labelledby="contact-heading">
      <div className="container narrow">
        <h2 id="contact-heading">Contact me</h2>
        <form onSubmit={handleSubmit} className="contact-form" noValidate>
          <div className="form-control">
            <label htmlFor="firstName">Name</label>
            <input
              id="firstName"
              name="firstName"
              value={values.firstName}
              onChange={handleChange('firstName')}
              onBlur={handleBlur('firstName')}
            />
            {touched.firstName && errors.firstName && <span className="err">{errors.firstName}</span>}
          </div>

          <div className="form-control">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange('email')}
              onBlur={handleBlur('email')}
            />
            {touched.email && errors.email && <span className="err">{errors.email}</span>}
          </div>

          <div className="form-control">
            <label htmlFor="type">Type of enquiry</label>
            <select id="type" name="type" value={values.type} onChange={handleChange('type')}>
              <option value="hireMe">Freelance project proposal</option>
              <option value="openSource">Open source consultancy session</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-control">
            <label htmlFor="comment">Your message</label>
            <textarea
              id="comment"
              name="comment"
              rows={5}
              value={values.comment}
              onChange={handleChange('comment')}
              onBlur={handleBlur('comment')}
            />
            {touched.comment && errors.comment && <span className="err">{errors.comment}</span>}
          </div>

          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Submitting...' : 'Submit'}
          </button>
        </form>
      </div>
    </section>
  );
}
