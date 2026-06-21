import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Profile from "../Profile/Profile";
import { 
  getUserByUsername, 
  getUserByUserId,
  getUserPhotosByUserId, 
  updateLoggedInUserFollowing, 
  updateFollowedUserFollowers 
} from "../../services/firebase";
import UserContext from "../../context/user";
import * as ROUTES from "../../constants/routes";

const FriendsProfile = () => {
  const { username } = useParams();
  const { user: authUser } = useContext(UserContext); // Firebase auth user
  const navigate = useNavigate();

  const [activeUser, setActiveUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [isFollowingProfile, setIsFollowingProfile] = useState(false);
  const [followerCount, setFollowerCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [userExists, setUserExists] = useState(true);

  useEffect(() => {
    async function loadData() {
      const targetUsername = username || 'raphael';
      
      let currentUser = null;
      if (authUser && authUser.uid) {
        const [user] = await getUserByUserId(authUser.uid);
        if (user) {
          setActiveUser(user);
          currentUser = user;
        }
      }

      const profileUser = await getUserByUsername(targetUsername);
      if (profileUser) {
        setUserProfile(profileUser);
        setFollowerCount(profileUser.followers ? profileUser.followers.length : 0);
        
        if (currentUser && currentUser.following) {
          setIsFollowingProfile(currentUser.following.includes(profileUser.userId));
        }
        
        const photosData = await getUserPhotosByUserId(profileUser.userId);
        const formattedPhotos = photosData.map(photo => ({
          id: photo.photoId || photo.docId,
          src: photo.imageSrc,
          alt: photo.caption,
          style: { width: "100%", height: "auto" }
        }));
        setPhotos(formattedPhotos);
      } else {
        setUserExists(false);
      }
      setLoading(false);
    }

    loadData();
  }, [username, authUser]);

  const handleToggleFollow = async () => {
    setIsFollowingProfile((isFollowingProfile) => !isFollowingProfile);
    setFollowerCount(isFollowingProfile ? followerCount - 1 : followerCount + 1);

    if (activeUser && userProfile) {
      await updateLoggedInUserFollowing(activeUser.docId, userProfile.userId, isFollowingProfile);
      await updateFollowedUserFollowers(userProfile.docId, activeUser.userId, isFollowingProfile);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-2xl font-semibold text-gray-500">Loading Profile...</p>
      </div>
    );
  }

  if (!userExists || !userProfile) {
    return (
      <div className="flex flex-col items-center justify-center mt-20">
        <p className="text-3xl font-bold text-gray-800 mb-4">User Not Found</p>
        <p className="text-gray-500 mb-6">The link you followed may be broken, or the page may have been removed.</p>
        <button 
          onClick={() => navigate(ROUTES.DASHBOARD)}
          className="bg-blue-medium font-bold text-white px-4 py-2 rounded"
        >
          Go back to Instagram
        </button>
      </div>
    );
  }

  const activeBtnFollow = activeUser?.username !== userProfile.username && authUser != null;

  const profileImageProps = {
    src: `/images/avatars/${userProfile.username}.jpg`,
    alt: `${userProfile.fullName} profile picture`,
    imageWrapperStyle: "h-40 w-40",
    imageStyle: "rounded-full object-cover",
    onError: (e) => { e.target.onerror = null; e.target.src = "/images/avatars/default.png"; }
  };

  const dataProfile = [
    { id: "photos", label: "posts", value: photos.length },
    { id: "followers", label: "followers", value: followerCount },
    { id: "following", label: "following", value: userProfile.following ? userProfile.following.length : 0 }
  ];

  return (
    <Profile
      profileImageProps={profileImageProps}
      userName={userProfile.username}
      countsData={dataProfile}
      bioText={userProfile.fullName}
      photos={photos}
      activeBtnFollow={activeBtnFollow}
      isFollowingProfile={isFollowingProfile}
      handleToggleFollow={handleToggleFollow}
    />
  );
};

export default FriendsProfile;