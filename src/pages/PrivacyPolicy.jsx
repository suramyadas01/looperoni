import React from 'react';
import '../styles/LegalPages.css';

const PrivacyPolicy = () => {
    return (
        <div className="legal-container">
            <header className="legal-header">
                <h1>Privacy Policy</h1>
                <p>Last updated: January 2026</p>
            </header>

            <section className="legal-section">
                <h2>1. Information We Collect</h2>
                <p>
                    looperoni collects and processes the following information to provide our services:
                </p>
                <ul>
                    <li><strong>Account Information:</strong> When you create an account, we collect your email address and encrypted password.</li>
                    <li><strong>User Content:</strong> Your custom presets, patterns, and musical compositions are stored in our cloud database.</li>
                    <li><strong>Usage Data:</strong> Basic usage statistics such as preset counts and account activity timestamps.</li>
                </ul>
            </section>

            <section className="legal-section">
                <h2>2. How We Use Your Information</h2>
                <p>We use your information to:</p>
                <ul>
                    <li>Authenticate your account and provide secure access to looperoni</li>
                    <li>Store and sync your custom presets across devices</li>
                    <li>Send password reset emails when requested</li>
                    <li>Improve our services and user experience</li>
                </ul>
            </section>

            <section className="legal-section">
                <h2>3. Data Storage and Security</h2>
                <p>
                    Your data is stored securely using Supabase, a trusted cloud infrastructure provider.
                    We implement the following security measures:
                </p>
                <ul>
                    <li>Passwords are encrypted using industry-standard hashing algorithms</li>
                    <li>All data transmission is encrypted using HTTPS/TLS</li>
                    <li>Row Level Security (RLS) ensures users can only access their own data</li>
                    <li>Regular security audits and updates</li>
                </ul>
            </section>

            <section className="legal-section">
                <h2>4. Data Retention</h2>
                <p>
                    We retain your data for as long as your account is active. If you delete your account,
                    your personal data and presets will be permanently removed from our systems within 30 days.
                </p>
            </section>

            <section className="legal-section">
                <h2>5. Your Rights</h2>
                <p>You have the right to:</p>
                <ul>
                    <li><strong>Access:</strong> View all data associated with your account</li>
                    <li><strong>Export:</strong> Download your presets using the export feature</li>
                    <li><strong>Delete:</strong> Remove individual presets or your entire account</li>
                    <li><strong>Correct:</strong> Update your account information</li>
                </ul>
            </section>

            <section className="legal-section">
                <h2>6. Third-Party Services</h2>
                <p>
                    looperoni uses Supabase for authentication and database services.
                    Supabase's privacy policy governs how they handle data on their infrastructure.
                    We do not sell or share your personal information with third parties for marketing purposes.
                </p>
            </section>

            <section className="legal-section">
                <h2>7. Cookies and Local Storage</h2>
                <p>
                    We use browser local storage and cookies to:
                </p>
                <ul>
                    <li>Maintain your authentication session</li>
                    <li>Remember your preferences within the application</li>
                </ul>
                <p>
                    These are essential for the application to function and cannot be disabled.
                </p>
            </section>

            <section className="legal-section">
                <h2>8. Children's Privacy</h2>
                <p>
                    looperoni is not intended for children under 13 years of age.
                    We do not knowingly collect personal information from children under 13.
                    If you believe we have collected information from a child under 13, please contact us.
                </p>
            </section>

            <section className="legal-section">
                <h2>9. Changes to This Policy</h2>
                <p>
                    We may update this Privacy Policy from time to time. We will notify users of significant
                    changes via email or through a notice on our website. Your continued use of looperoni
                    after changes constitutes acceptance of the updated policy.
                </p>
            </section>

            <section className="legal-section">
                <h2>10. Contact Us</h2>
                <p>
                    If you have any questions about this Privacy Policy or our data practices,
                    please reach out through our Feedback page.
                </p>
            </section>
        </div>
    );
};

export default PrivacyPolicy;
