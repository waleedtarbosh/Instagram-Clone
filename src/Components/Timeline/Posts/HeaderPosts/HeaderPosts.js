import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../../pages/Login/Image/Image';
import PropTypes from 'prop-types';
import * as ROUTES from "../../../../constants/routes";

const profileImageProps = {
  src: '/images/avatars/raphael.jpg',
  alt: 'img profile',
  imageWrapperStyle: 'h-8 w-8 flex mr-3',
  imageStyle: 'rounded-full object-cover',
  onError: (e) => { e.target.onerror = null; e.target.src = '/images/avatars/default.png'; }
};

const HeaderPosts = ({ username }) => {
  return (
    <div className="flex border-b border-gray-primary h-4 p-4 py-8">
      <div className="flex items-center">
        <Link to={`/p/${username}`} className="flex items-center">
          <Image {...profileImageProps} />
          <p className="font-bold">{username}</p>
        </Link>
      </div>
    </div>
  );
};

export default HeaderPosts;

HeaderPosts.propTypes = {
  username: PropTypes.string.isRequired,
};