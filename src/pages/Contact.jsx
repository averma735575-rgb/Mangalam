import { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Clock } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Button } from '../components/common/Button';
import { Input, TextArea } from '../components/common/Input';
import { validateForm } from '../utils/validation';

export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm(formData, ['name', 'email', 'message']);

    if (Object.keys(errors).length > 0) {
      setErrors(errors);
      return;
    }

    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-primary-500 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl opacity-90">We'd love to hear from you!</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Phone */}
            <div className="border rounded p-6">
              <div className="flex items-start gap-4">
                <Phone className="text-primary-500 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-bold mb-2">Phone</h3>
                  <a href={`tel:${siteConfig.phone}`} className="text-primary-500 hover:underline">
                    {siteConfig.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="border rounded p-6">
              <div className="flex items-start gap-4">
                <Mail className="text-primary-500 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-bold mb-2">Email</h3>
                  <a href={`mailto:${siteConfig.email}`} className="text-primary-500 hover:underline">
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="border rounded p-6">
              <div className="flex items-start gap-4">
                <MessageCircle className="text-primary-500 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-bold mb-2">WhatsApp</h3>
                  <a
                    href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-500 hover:underline"
                  >
                    {siteConfig.whatsapp}
                  </a>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="border rounded p-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-primary-500 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-bold mb-2">Address</h3>
                  <p className="text-dark-100 text-sm">{siteConfig.address}</p>
                </div>
              </div>
            </div>

            {/* Timings */}
            <div className="border rounded p-6">
              <div className="flex items-start gap-4">
                <Clock className="text-primary-500 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-bold mb-2">Store Hours</h3>
                  <p className="text-dark-100 text-sm">
                    {siteConfig.openingTime} - {siteConfig.closingTime}<br />
                    Every Day
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="border rounded p-8">
              <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>

              {submitted && (
                <div className="mb-6 p-4 bg-status-success text-white rounded">
                  ✓ Thank you for your message! We'll get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  label="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  error={errors.name}
                  required
                />

                <Input
                  label="Your Email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  required
                />

                <TextArea
                  label="Message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  error={errors.message}
                  required
                  rows="6"
                  placeholder="Tell us how we can help..."
                />

                <Button type="submit" variant="primary" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>

              <p className="text-dark-100 text-sm mt-6 p-4 bg-light-100 rounded">
                📝 <strong>Note:</strong> This is a demo contact form. Messages are not actually sent.
                For immediate assistance, please call or email us directly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
