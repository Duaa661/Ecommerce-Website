import React from 'react'
import './contact.css'
const Contact = () => {
  return (
    <div className='contact'>
      <form action=""  method="POST"
  data-netlify="true"
  netlify-honeypot="bot-field" name='contact-form'>
        <input type="text" placeholder='ENter Your Name...' name='username' required />
        <input type="email" placeholder="Enter Your Email" name='email' required />
        <textarea className='area' name="message" placeholder="Enter Your Message" required></textarea>
         <button>Submit</button>
      </form>
    </div>
  )
}

export default Contact
