import React from 'react';
import { useFormik } from 'formik';

const ContactForm = () => {
  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      message: ''
    },
    onSubmit: values => {
      alert(JSON.stringify(values, null, 2));
    },
  });

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-green-700 mb-4">Contact Us</h2>
      <form onSubmit={formik.handleSubmit} className="space-y-4">
        <input
          className="w-full p-2 border rounded"
          name="name"
          placeholder="Your Name"
          onChange={formik.handleChange}
          value={formik.values.name}
        />
        <input
          className="w-full p-2 border rounded"
          name="email"
          type="email"
          placeholder="Your Email"
          onChange={formik.handleChange}
          value={formik.values.email}
        />
        <textarea
          className="w-full p-2 border rounded"
          name="message"
          placeholder="Your Message"
          onChange={formik.handleChange}
          value={formik.values.message}
        />
        <button type="submit" className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800">
          Send
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
