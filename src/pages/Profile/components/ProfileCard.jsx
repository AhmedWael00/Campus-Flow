import { card, border, muted } from "./styles";

export default function ProfileCard({ profile }) {
  const initials = profile.name?.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const details = [["Major", profile.major], ["Academic Year", profile.year]];

  return (
        <aside className={`lg:col-span-4 p-6 space-y-6 ${card}`}>
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-20 h-20 rounded-full bg-light-primary text-white text-headline-lg font-semibold flex items-center justify-center">
              {initials}
            </div>
            <div className="space-y-1 max-w-full">
              <h2 className="text-title-lg font-semibold">{profile.name}</h2>
              <p className={`text-body-sm break-all ${muted}`}>{profile.email}</p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-light-primary-tint dark:bg-dark-primary-tint text-light-on-primary-tint dark:text-dark-on-primary-tint text-label-md font-medium">
              {initials} · Active Student
            </span>
          </div>
          <div className={`pt-5 border-t ${border} space-y-3 text-body-sm`}>
            {details.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-3">
                <span className={muted}>{label}</span>
                <span className="font-medium text-right">{value}</span>
              </div>
            ))}
            <div className="flex justify-between">
              <span className={muted}>Account Status</span>
              <span className="font-medium text-light-success dark:text-dark-success">Verified</span>
            </div>
          </div>
        </aside>
  );
}
