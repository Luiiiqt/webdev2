import ProfileCard from "./ProfileCard";

export default function ProfileList() {
  return (
    <div>
      <h2>Profile List</h2>
      <ProfileCard name="Luigi Hufana" age={20} role="UI/UX Designer" />
      <ProfileCard name="Justine Salazar" age={19} role="Front-End Developer" />
      <ProfileCard name="Bench Tamayo" age={19} role="Back-End Developer" />
    </div>
  );
}