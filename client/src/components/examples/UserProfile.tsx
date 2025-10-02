import { UserProfile } from "../UserProfile";

export default function UserProfileExample() {
  return (
    <div className="p-8 flex justify-center">
      <UserProfile
        username="ArtMaster"
        email="artmaster@drawguess.com"
        gamesPlayed={127}
        wins={48}
        friendsCount={23}
      />
    </div>
  );
}
