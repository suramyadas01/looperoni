import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { presetService } from '../lib/presetService';
import Modal from '../components/Modal';
import '../styles/Profile.css';

const Profile = () => {
    const { user, signOut, updatePassword, deleteAccount } = useAuth();
    const navigate = useNavigate();

    const [presetCount, setPresetCount] = useState(0);
    const [showPasswordForm, setShowPasswordForm] = useState(false);
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [passwordSuccess, setPasswordSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const [deleteModal, setDeleteModal] = useState({ isOpen: false, step: 1 });
    const [deleteConfirmText, setDeleteConfirmText] = useState('');
    const [deleteLoading, setDeleteLoading] = useState(false);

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

    const handleDeleteAccountClick = () => {
        setDeleteModal({ isOpen: true, step: 1 });
        setDeleteConfirmText('');
    };

    const handleDeleteAccountConfirm = async () => {
        if (deleteConfirmText !== 'DELETE') {
            return;
        }

        setDeleteLoading(true);

        try {
            const result = await deleteAccount();

            if (result.error) {
                if (result.partialSuccess) {
                    // Data deleted but account deletion failed
                    alert(result.message || 'Your data has been deleted. Please contact support to complete account deletion.');
                    navigate('/login');
                } else {
                    alert('Failed to delete account. Please try again or contact support.');
                }
            } else {
                // Complete success
                navigate('/login?deleted=true');
            }
        } catch (error) {
            console.error('Delete account error:', error);
            alert('An error occurred while deleting your account. Please contact support.');
        } finally {
            setDeleteLoading(false);
            setDeleteModal({ isOpen: false, step: 1 });
        }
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
                    <div className="danger-zone-actions">
                        <button className="profile-btn logout" onClick={handleSignOut}>
                            Sign Out
                        </button>
                        <button className="profile-btn danger" onClick={handleDeleteAccountClick}>
                            Delete Account
                        </button>
                    </div>
                    <p className="danger-zone-warning">
                        Deleting your account will permanently remove all your data including {presetCount} saved preset{presetCount !== 1 ? 's' : ''}.
                        This action cannot be undone.
                    </p>
                </section>
            </div>

            {/* Delete Account Confirmation Modal */}
            {deleteModal.step === 1 && (
                <Modal
                    isOpen={deleteModal.isOpen}
                    onClose={() => setDeleteModal({ isOpen: false, step: 1 })}
                    onConfirm={() => setDeleteModal({ isOpen: true, step: 2 })}
                    title="Delete Account?"
                    type="confirm"
                    danger={true}
                    confirmText="Continue"
                    cancelText="Cancel"
                >
                    <div className="modal-warning">
                        <p><strong>This action cannot be undone.</strong></p>
                        <p>Deleting your account will permanently remove:</p>
                        <ul style={{ marginTop: '12px', marginBottom: '12px' }}>
                            <li>Your account information and login credentials</li>
                            <li>All {presetCount} saved preset{presetCount !== 1 ? 's' : ''}</li>
                            <li>All associated data in compliance with data protection laws</li>
                        </ul>
                        <p>Are you sure you want to proceed?</p>
                    </div>
                </Modal>
            )}

            {deleteModal.step === 2 && (
                <Modal
                    isOpen={deleteModal.isOpen}
                    onClose={() => setDeleteModal({ isOpen: false, step: 1 })}
                    onConfirm={handleDeleteAccountConfirm}
                    title="Final Confirmation"
                    type="prompt"
                    danger={true}
                    confirmText={deleteLoading ? "Deleting..." : "Delete My Account"}
                    cancelText="Cancel"
                    showInput={true}
                    inputPlaceholder="Type DELETE to confirm"
                    inputValue={deleteConfirmText}
                    onInputChange={setDeleteConfirmText}
                >
                    <div className="modal-error">
                        <p><strong>Last chance to cancel.</strong></p>
                        <p>
                            To confirm deletion of your account and all associated data,
                            type <strong>DELETE</strong> in the box below.
                        </p>
                    </div>
                </Modal>
            )}
        </div>
    );
};

export default Profile;
