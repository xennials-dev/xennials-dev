import React, { useState } from 'react';
import styles from './BookingCalendar.module.css';

const TIME_SLOTS = [
  '09:00 AM EST',
  '10:30 AM EST',
  '01:00 PM EST',
  '02:30 PM EST',
  '04:00 PM EST'
];

const SPECIALISTS = [
  { id: 'alex', name: 'Dr. Alex Vance', role: 'Chief AI Architect', topic: 'Enterprise LLMs & Swarms' },
  { id: 'sarah', name: 'Sarah Chen', role: 'Head of Automation Solutions', topic: 'OCR & Process Engineering' },
  { id: 'marcus', name: 'Marcus Devlin', role: 'Lead Security & Infrastructure', topic: 'HIPAA & SOC2 Guardrails' }
];

const BookingCalendar = () => {
  const [selectedDate, setSelectedDate] = useState(15); // Default day
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[1]);
  const [selectedSpecialist, setSelectedSpecialist] = useState(SPECIALISTS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [isBooked, setIsBooked] = useState(false);

  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) return;
    setIsBooked(true);
  };

  const handleReset = () => {
    setIsBooked(false);
    setName('');
    setEmail('');
    setNotes('');
  };

  return (
    <div className={styles.bookingCard} id="booking">
      <div className={styles.header}>
        <span className={styles.badge}>
          <i className="fas fa-calendar-check"></i> Instant Consultation Scheduler
        </span>
        <h3 className={styles.title}>Book a 30-Minute AI Architecture Discovery Session</h3>
        <p className={styles.subtitle}>
          Select your preferred time slot and consult directly with an enterprise AI solutions engineer.
        </p>
      </div>

      {!isBooked ? (
        <form onSubmit={handleBookingSubmit} className={styles.schedulerGrid}>
          {/* Step 1: Specialist Selection */}
          <div className={styles.sectionBlock}>
            <label className={styles.label}><i className="fas fa-user-astronaut"></i> Select Lead Specialist:</label>
            <div className={styles.specialistGrid}>
              {SPECIALISTS.map(spec => (
                <button
                  type="button"
                  key={spec.id}
                  className={`${styles.specialistCard} ${selectedSpecialist.id === spec.id ? styles.activeCard : ''}`}
                  onClick={() => setSelectedSpecialist(spec)}
                >
                  <div className={styles.specName}>{spec.name}</div>
                  <div className={styles.specRole}>{spec.role}</div>
                  <div className={styles.specTopic}>{spec.topic}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Date Grid */}
          <div className={styles.sectionBlock}>
            <label className={styles.label}><i className="fas fa-calendar-alt"></i> Select Date (September 2026):</label>
            <div className={styles.dateGrid}>
              {daysInMonth.map(day => {
                const isWeekend = day % 7 === 0 || day % 7 === 6;
                return (
                  <button
                    type="button"
                    key={day}
                    disabled={isWeekend}
                    className={`${styles.dateBtn} ${selectedDate === day ? styles.activeDate : ''} ${isWeekend ? styles.disabledDate : ''}`}
                    onClick={() => setSelectedDate(day)}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Time Slot Grid */}
          <div className={styles.sectionBlock}>
            <label className={styles.label}><i className="fas fa-clock"></i> Select Time Slot:</label>
            <div className={styles.timeGrid}>
              {TIME_SLOTS.map((slot, idx) => (
                <button
                  type="button"
                  key={idx}
                  className={`${styles.timeBtn} ${selectedTime === slot ? styles.activeTime : ''}`}
                  onClick={() => setSelectedTime(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Step 4: Contact Form Fields */}
          <div className={styles.formRow}>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Your Full Name *</label>
              <input
                type="text"
                required
                className={styles.input}
                placeholder="Jane Doe"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Corporate Email *</label>
              <input
                type="email"
                required
                className={styles.input}
                placeholder="jane@company.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel}>Project Requirements / Automation Goals (Optional)</label>
            <textarea
              className={styles.textarea}
              rows={2}
              placeholder="e.g. Seeking automated invoice OCR processing and custom LLM agent swarm..."
              value={notes}
              onChange={e => setNotes(e.target.value)}
            />
          </div>

          <button type="submit" className={styles.submitBtn}>
            <i className="fas fa-check-circle"></i> Confirm Discovery Call ({selectedSpecialist.name} • Sept {selectedDate}, {selectedTime})
          </button>
        </form>
      ) : (
        /* Booking Confirmation Screen */
        <div className={styles.successBox}>
          <div className={styles.successIcon}>
            <i className="fas fa-calendar-check"></i>
          </div>
          <h4 className={styles.successTitle}>Consultation Session Confirmed!</h4>
          <p className={styles.successDesc}>
            A calendar invitation and Google Meet link have been dispatched to <strong>{email}</strong>.
          </p>

          <div className={styles.summaryCard}>
            <div><strong>Specialist:</strong> {selectedSpecialist.name} ({selectedSpecialist.role})</div>
            <div><strong>Date & Time:</strong> September {selectedDate}, 2026 at {selectedTime}</div>
            <div><strong>Attendee:</strong> {name} ({email})</div>
          </div>

          <button className={styles.resetBtn} onClick={handleReset}>
            Schedule Another Consultation
          </button>
        </div>
      )}
    </div>
  );
};

export default BookingCalendar;
