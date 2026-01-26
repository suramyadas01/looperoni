import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import '../styles/Feedback.css';

const Feedback = () => {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        category: 'general',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const { error: insertError } = await supabase
                .from('feedback')
                .insert([
                    {
                        name: formData.name || null,
                        email: formData.email || null,
                        category: formData.category,
                        message: formData.message,
                        user_id: user?.id || null
                    }
                ]);

            if (insertError) throw insertError;

            setSubmitted(true);
            setFormData({
                name: '',
                email: '',
                category: 'general',
                message: ''
            });
        } catch (err) {
            console.error('Error submitting feedback:', err);
            setError('Failed to submit feedback. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="feedback-container">
            <header className="feedback-header">
                <h1>Feedback</h1>
                <p>We'd love to hear from you! Share your thoughts, report bugs, or suggest new features.</p>
            </header>

            {submitted ? (
                <div className="feedback-success">
                    <div className="success-icon">&#10003;</div>
                    <h2>Thank You!</h2>
                    <p>Your feedback has been received. We appreciate you taking the time to help us improve looperoni.</p>
                    <button
                        className="submit-another-btn"
                        onClick={() => setSubmitted(false)}
                    >
                        Submit Another Response
                    </button>
                </div>
            ) : (
                <form className="feedback-form" onSubmit={handleSubmit}>
                    {error && <div className="feedback-error">{error}</div>}
                    <div className="form-group">
                        <label htmlFor="name">Name (optional)</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your name"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email (optional)</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="your@email.com"
                        />
                        <span className="form-hint">Only if you'd like a response</span>
                    </div>

                    <div className="form-group">
                        <label htmlFor="category">Category</label>
                        <select
                            id="category"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                        >
                            <option value="general">General Feedback</option>
                            <option value="bug">Bug Report</option>
                            <option value="feature">Feature Request</option>
                            <option value="question">Question</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Message *</label>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Tell us what's on your mind..."
                            rows="6"
                            required
                        />
                    </div>

                    <button type="submit" className="submit-btn" disabled={loading}>
                        {loading ? 'Sending...' : 'Send Feedback'}
                    </button>
                </form>
            )}

            <section className="feedback-info">
                <h2>Other Ways to Reach Us</h2>
                <div className="info-cards">
                    <div className="info-card">
                        <div className="info-icon">&#128027;</div>
                        <h3>Found a Bug?</h3>
                        <p>Please include steps to reproduce the issue, your browser version, and any error messages you see.</p>
                    </div>
                    <div className="info-card">
                        <div className="info-icon">&#128161;</div>
                        <h3>Have an Idea?</h3>
                        <p>We're always looking for ways to improve. Share your feature requests and suggestions!</p>
                    </div>
                    <div className="info-card">
                        <div className="info-icon">&#127908;</div>
                        <h3>Share Your Music</h3>
                        <p>Created something cool with looperoni? We'd love to hear about your creations!</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Feedback;
