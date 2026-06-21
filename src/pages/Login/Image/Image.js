import React from 'react';

const Image = ({ src, alt , imageWrapperStyle, imageStyle, onError }) => {
  const doesImageStyleExist = () => imageStyle;

  return (
    <div  className={`${imageWrapperStyle}`}>
      <img src={src} alt={alt} className={doesImageStyleExist()} onError={onError} />
    </div>
  );
};

export default Image;