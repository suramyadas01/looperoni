import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { presetService } from '../lib/presetService';
import '../styles/Profile.css';

const Profile = () => {
    const { user, signOut, updatePassword } = useAuth();
    const navigate = useNavigate();

    const [presetCount, setPresetCount] = useState(0);
    const [showPasswordForm, setShowPasswordForm] = useState(false);
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [passwordSuccess, setPasswordSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            presetService.getPresetCount(user.id).then(setPresetCount);
        }
    }, [user]);

    const handleSignOut = async () => {
        await signOut();
        navigate('/login');
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        setPasswordError('');
        setPasswordSuccess(false);

        if (newPassword !== confirmPassword) {
            setPasswordError('Passwords do not match');
            return;
        }

        if (newPassword.length < 6) {
            setPasswordError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        try {
            const { error } = await updatePassword(newPassword);

            if (error) {
                setPasswordError(error.message);
            } else {
                setPasswordSuccess(true);
                setNewPassword('');
                setConfirmPassword('');
                setShowPasswordForm(false);
            }
        } catch (err) {
            setPasswordError('An unexpected error occurred');
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="profile-container">
            <header className="profile-header">
                <h1>My Profile</h1>
                <p>Manage your looperoni account</p>
            </header>

            <div className="profile-content">
                <section className="profile-section">
                    <h2>Account Information</h2>
                    <div className="profile-info">
                        <div className="info-row">
                            <span className="info-label">Email</span>
                            <span className="info-value">{user?.email}</span>
                        </div>
                        <div className="info-row">
                            <span className="info-label">Member Since</span>
                            <span className="info-value">
                                {user?.created_at ? formatDate(user.created_at) : 'N/A'}
                            </span>
                        </div>
                        <div className="info-row">
                            <span className="info-label">User ID</span>
                            <span className="info-value info-id">{user?.id}</span>
                        </div>
                    </div>
                </section>

                <section className="profile-section">
                    <h2>Statistics</h2>
                    <div className="stats-grid">
                        <div className="stat-card">
                            <span className="stat-value">{presetCount}</span>
                            <span className="stat-label">Saved Presets</span>
                        </div>
                    </div>
                </section>

                <section className="profile-section">
                    <h2>Security</h2>

                    {passwordSuccess && (
                        <div className="profile-success">
                            Password updated successfully!
                        </div>
                    )}

                    {!showPasswordForm ? (
                        <button
                            className="profile-btn secondary"
                            onClick={() => setShowPasswordForm(true)}
                        >
                            Change Password
                        </button>
                    ) : (
                        <form onSubmit={handlePasswordChange} className="password-form">
                            {passwordError && (
                                <div className="profile-error">{passwordError}</div>
                            )}

                            <div className="form-group">
                                <label htmlFor="newPassword">New Password</label>
                                <input
                                    type="password"
                                    id="newPassword"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    placeholder="Enter new password"
                                    required
                                    disabled={loading}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="confirmPassword">Confirm Password</label>
                                <input
                                    type="password"
                                    id="confirmPassword"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="Confirm new password"
                                    required
                                    disabled={loading}
                                />
                            </div>

                            <div className="password-form-actions">
                                <button
                                    type="button"
                                    className="profile-btn secondary"
                                    onClick={() => {
                                        setShowPasswordForm(false);
                                        setPasswordError('');
                                    }}
                                    disabled={loading}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="profile-btn primary"
                                    disabled={loading}
                                >
                                    {loading ? 'Updating...' : 'Update Password'}
                                </button>
                            </div>
                        </form>
                    )}
                </section>

                <section className="profile-section danger-zone">
                    <h2>Account Actions</h2>
                    <button className="profile-btn logout" onClick={handleSignOut}>
                        Sign Out
                    </button>
                </section>
            </div>
        </div>
    );
};

export default Profile;
