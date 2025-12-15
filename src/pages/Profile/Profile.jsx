import React from 'react';
import { useSelector } from 'react-redux';
import { Container, ProfileCard, Avatar, UserInfo, UserName, UserEmail } from './Profile.styles';

const Profile = () => {
  const { user, isAuthenticated } = useSelector(state => state.auth);

  if (!isAuthenticated) {
    return (
      <Container>
        <ProfileCard>
          <p>Please login to view your profile</p>
        </ProfileCard>
      </Container>
    );
  }

  return (
    <Container>
      <ProfileCard>
        <Avatar>👤</Avatar>
        <UserInfo>
          <UserName>{user.name}</UserName>
          <UserEmail>{user.email}</UserEmail>
        </UserInfo>
      </ProfileCard>
    </Container>
  );
};

export default Profile;