import React, { useState, useEffect } from 'react'
import styles from './EditProfile.module.css';
import { Link } from "react-router-dom";
import Image from '../../Login/Image/Image';
import useUser from '../../../hooks/use-user';
import { updateUserProfile } from '../../../services/firebase';

const EditProfile = () => {
  const { user } = useUser();
  const [fullName, setFullName] = useState("");
  const [bio, setBio] = useState("");
  const [gender, setGender] = useState("male");
  const [isUpdating, setIsUpdating] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (user) {
      setFullName(user.fullName || "");
      setBio(user.bio || "");
      setGender(user.gender || "male");
    }
  }, [user]);

  if (!user) {
    return <div className="p-4">Loading settings...</div>;
  }

  const handleSave = async (e) => {
    e.preventDefault();
    setIsUpdating(true);
    setMessage("");

    try {
      await updateUserProfile(user.docId, {
        fullName: fullName,
        bio: bio,
        gender: gender
      });
      setMessage("Profile updated successfully!");
      // Hide message after 3 seconds
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage("Error updating profile. Please try again.");
      console.error(error);
    }

    setIsUpdating(false);
  };

  const profileImageProps = {
    src: `/images/avatars/${user.username}.jpg`,
    alt: "img profile",
    imageWrapperStyle: "h-16 w-16 mr-4 mb-4 flex",
    imageStyle: "rounded-full object-cover aspect-square",
    onError: (e) => { e.target.onerror = null; e.target.src = "/images/avatars/default.png"; }
  };

  return (
    <div className={styles.content}>
      <section id="edit-profile-section" className="p-4">
        <form onSubmit={handleSave}>
          {message && (
            <div className={`mb-4 p-2 rounded text-center font-bold ${message.includes("success") ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
              {message}
            </div>
          )}
          
          <div className={styles['form-group']}>
            <div className={styles['profile-info']}>
                <Image {...profileImageProps} className={`${styles['profile-photo-preview']}`} id="profile-photo-preview" ></Image>
              <div className={styles['profile-text']}>{user.username}</div>
            </div>
            <label htmlFor="profile-photo" className={styles['profile-photo-label']} id="profile-photo-label" />
            <input type="file" className={styles['profile-photo1']} id="profile-photo" disabled />
          </div>
          
          <div className={styles['form-group']}>
            <label htmlFor="name" className={styles['label-name']} id="label-name">Name:</label>
            <input 
              type="text" 
              id="name" 
              className={styles['name']} 
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
            <div className={styles['note']} >To help people discover your account, use the name people know you by, whether it's your full name, nickname, or business name.</div>
            <p className={styles['note-description']}>You can only change your name twice within a 14-day period.</p>
          </div>
          
          <div className={styles['form-group']}>
            <label htmlFor="username" className={styles['label-username']} id="label-username">Username:</label>
            <input type="text" id="username" className={styles['username']} defaultValue={user.username} readOnly disabled title="Username changes are disabled for now"/>
            <p className={styles['note']}>In most cases, you will be able to change your username back to {user.username} for an additional 14 days. <Link to="/" className={styles['note-link']}>More information</Link></p>
          </div>
          
          <div className={styles['form-group']}>
            <label htmlFor="description" className={styles['label-description']} id="label-description">Description:</label>
            <textarea 
              id="description" 
              className={styles['description']} 
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />
          </div>
          
          <div className={styles['form-group']}>
            <h6 className={styles['note']}>Personal Information</h6>
            <p className={styles['note']}>Provide your personal information, even if the account is used for a business, a pet, etc. This information will not be kept in your public profile.</p>
            <label htmlFor="email" className={styles['label-email']} id="label-email">Email:</label>
            <input type="email" id="email" className={styles['email']} defaultValue={user.emailAddress} readOnly disabled title="Email changes are disabled for now"/>
          </div>
          
          <div className={styles['form-group']}>
            <label htmlFor="gender" className={styles['label-gender']}  id="label-gender">Gender:</label>
            <select 
              id="gender" 
              className={styles['gender']}
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          <div className={styles['button-Temporarily']}>
            <button 
              type="submit" 
              className={`${styles['save-button']} ${isUpdating ? 'opacity-50 cursor-not-allowed' : ''}`} 
              id="save-changes-button"
              disabled={isUpdating}
            >
              {isUpdating ? 'Saving...' : 'Send'}
            </button>
            <Link to="#" className={styles['deactivate-account-text']}>Temporarily deactivate my account</Link>
          </div>
        </form>
      </section>
    </div>
  )
}

export default EditProfile