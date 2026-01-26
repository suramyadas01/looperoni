import React from 'react';
import '../styles/LegalPages.css';

const TermsOfService = () => {
    return (
        <div className="legal-container">
            <header className="legal-header">
                <h1>Terms of Service</h1>
                <p>Last updated: January 2026</p>
            </header>

            <section className="legal-section">
                <h2>1. Acceptance of Terms</h2>
                <p>
                    By creating an account and using looperoni, you agree to be bound by these Terms of Service.
                    If you do not agree to these terms, please do not create an account or use the application.
                </p>
            </section>

            <section className="legal-section">
                <h2>2. Description of Service</h2>
                <p>
                    looperoni is a web-based drum machine and music production tool that allows users to:
                </p>
                <ul>
                    <li>Create and edit drum patterns using a 16-step sequencer</li>
                    <li>Customize instrument sounds with real-time synthesis</li>
                    <li>Save custom presets to the cloud for access across devices</li>
                    <li>Export and import presets for sharing</li>
                </ul>
            </section>

            <section className="legal-section">
                <h2>3. Account Registration</h2>
                <p>To use looperoni, you must create an account. You agree to:</p>
                <ul>
                    <li>Provide accurate and complete registration information</li>
                    <li>Maintain the security of your password</li>
                    <li>Accept responsibility for all activities under your account</li>
                    <li>Notify us immediately of any unauthorized use</li>
                </ul>
                <p>
                    You must be at least 13 years old to create an account. By registering,
                    you confirm that you meet this age requirement.
                </p>
            </section>

            <section className="legal-section">
                <h2>4. User Conduct</h2>
                <p>You agree to use looperoni only for lawful purposes. You shall not:</p>
                <ul>
                    <li>Attempt to gain unauthorized access to other users' accounts or data</li>
                    <li>Use the service to create content that infringes on others' intellectual property rights</li>
                    <li>Attempt to interfere with or disrupt the service or servers</li>
                    <li>Share your account credentials with others</li>
                    <li>Use automated systems to access the service without permission</li>
                </ul>
            </section>

            <section className="legal-section">
                <h2>5. Intellectual Property</h2>
                <p>
                    <strong>Your Creations:</strong> You retain all rights to the musical patterns, compositions,
                    and presets you create using looperoni. You grant us a limited license to store and
                    process your content solely to provide the service.
                </p>
                <p>
                    <strong>Our Software:</strong> The looperoni application, including its code, design,
                    and branding, is protected by intellectual property laws. You may not copy, modify,
                    or distribute the application without permission.
                </p>
            </section>

            <section className="legal-section">
                <h2>6. Data and Privacy</h2>
                <p>
                    Your use of looperoni is also governed by our Privacy Policy, which describes how we
                    collect, use, and protect your personal information. By using looperoni, you consent
                    to our data practices as described in the Privacy Policy.
                </p>
            </section>

            <section className="legal-section">
                <h2>7. Service Availability</h2>
                <p>
                    We strive to maintain looperoni's availability but do not guarantee uninterrupted access.
                    The service may be temporarily unavailable due to maintenance, updates, or circumstances
                    beyond our control. We will make reasonable efforts to notify users of planned downtime.
                </p>
            </section>

            <section className="legal-section">
                <h2>8. Account Termination</h2>
                <p>
                    You may delete your account at any time through the Profile page. We reserve the right
                    to suspend or terminate accounts that violate these Terms of Service. Upon termination,
                    your data will be deleted according to our data retention policy.
                </p>
            </section>

            <section className="legal-section">
                <h2>9. Disclaimer of Warranties</h2>
                <p>
                    looperoni is provided "as is" without warranties of any kind, either express or implied.
                    We do not guarantee that the service will be uninterrupted, error-free, or free of
                    harmful components. Use of the service is at your own risk.
                </p>
            </section>

            <section className="legal-section">
                <h2>10. Limitation of Liability</h2>
                <p>
                    To the fullest extent permitted by law, looperoni and its creators shall not be liable
                    for any indirect, incidental, special, consequential, or punitive damages arising from
                    your use of the service, including but not limited to loss of data or musical compositions.
                </p>
            </section>

            <section className="legal-section">
                <h2>11. Changes to Terms</h2>
                <p>
                    We reserve the right to modify these Terms of Service at any time. We will notify users
                    of significant changes via email or through a notice on our website. Continued use of
                    looperoni after changes constitutes acceptance of the new terms.
                </p>
            </section>

            <section className="legal-section">
                <h2>12. Governing Law</h2>
                <p>
                    These Terms of Service shall be governed by and construed in accordance with applicable
                    laws, without regard to conflict of law principles.
                </p>
            </section>

            <section className="legal-section">
                <h2>13. Contact</h2>
                <p>
                    For questions about these Terms of Service, please visit our Feedback page.
                </p>
            </section>
        </div>
    );
};

export default TermsOfService;
