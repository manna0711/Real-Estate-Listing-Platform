import React from 'react'

const ContactInfo = () => {
  return (
    <div className="contact-info">
      <div className="address mt-2">
        <i className="icon-room"></i>
        <h4 className="mb-2">Location:</h4>
        <p>
          43 Raymouth Rd. Baltemoer,<br />
          London 3910
        </p>
      </div>
      <div className="open-hours mt-4">
        <i className="icon-clock-o"></i>
        <h4 className="mb-2">Open Hours:</h4>
        <p>
          Sunday-Friday:<br />
          11:00 AM - 2300 PM
        </p>
      </div>
      <div className="email mt-4">
        <i className="icon-envelope"></i>
        <h4 className="mb-2">Email:</h4>
        <p>info@Untree.co</p>
      </div>
      <div className="phone mt-4">
        <i className="icon-phone"></i>
        <h4 className="mb-2">Call:</h4>
        <p>+1 1234 55488 55</p>
      </div>
    </div>
  )
}

export default ContactInfo